"use server";

import { after } from "next/server";
import { revalidatePath, revalidateTag, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { AdminAuthError, assertAccess } from "@/lib/admin/auth";
import { aiConfigured } from "@/lib/ai/provider";
import { ensureArabic } from "@/lib/ai/translate-post";
import { categorizeLegacyArticles, importLegacyArticles } from "@/lib/blog-import";
import { parseBlocks } from "@/lib/content-blocks";
import { parseFaq, parseLinks, parseList, parseSources } from "@/lib/post-fields";
import { checkPost } from "@/lib/post-validation";
import {
  POSTS_TAG,
  deletePost,
  getPostAdmin,
  isPostSlugTaken,
  isReservedSlug,
  postPath,
  savePost,
  type Post,
  type PostStatus,
} from "@/lib/posts";
import { articleSlug, slugify } from "@/lib/slug";
import { coverObjectPath, deleteCover } from "@/lib/storage";
import { articleUrls, pingIndexNow } from "@/lib/indexnow";
import { blogCategories } from "@/lib/legacy-seo";
import { libraryCover } from "@/lib/blog-covers";
import { AUTHORS, isAuthorSlug } from "@/lib/authors";

export type PostFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  warnings?: string[];
  saved?: boolean;
  values?: Record<string, string>;
};

const schema = z.object({
  intent: z.enum(["draft", "published"]),
  title: z.string().trim().min(1, "Enter a title.").max(160),
  slug: z.string().trim().max(90).optional(),
  seoTitle: z.string().trim().max(120),
  description: z.string().trim().max(400),
  keywords: z.string().max(2000),
  geoTerms: z.string().max(2000),
  body: z.string().max(80000),
  faq: z.string().max(20000),
  related: z.string().max(4000),
  sources: z.string().max(8000),
  coverUrl: z.string().trim().max(1200),
  coverAlt: z.string().trim().max(250),
});

/** The pages that list or render articles, in both languages. */
function pagePaths(path: string) {
  return [
    "/blog",
    "/ar/blog",
    path,
    `/ar${path}`,
    "/sitemap.xml",
    "/llms.txt",
    "/feed.xml",
    "/ar/feed.xml",
  ];
}

/** Refresh every public surface that lists or renders articles. For Server Actions. */
function revalidateBlog(path: string) {
  updateTag(POSTS_TAG);
  for (const target of pagePaths(path)) revalidatePath(target);
  for (const pattern of ["/blog/[category]", "/ar/blog/[category]", "/category/[slug]", "/ar/category/[slug]", "/[...legacy]", "/ar/[...legacy]"]) {
    revalidatePath(pattern, "page");
  }
}

/** Same, for work that finishes after the response (the Arabic version is written then). */
function revalidateBlogLater(path: string) {
  try {
    revalidateTag(POSTS_TAG, { expire: 0 });
    for (const target of pagePaths(path)) revalidatePath(target);
    revalidatePath("/ar/blog/[category]", "page");
    revalidatePath("/ar/[...legacy]", "page");
  } catch (err) {
    console.error("[blog] could not refresh pages after translating:", err instanceof Error ? err.message : err);
  }
}

/** Tells IndexNow engines once the response has been sent (publish, edit, unpublish or delete). */
function pingAfter(path: string, hasArabic: boolean) {
  after(() => pingIndexNow(articleUrls(path, hasArabic)));
}

/** Writes or refreshes the Arabic version once the response has been sent. Drafts are translated when published. */
function translateAfterSave(post: { id: string; path: string; status: PostStatus }) {
  if (post.status !== "published" || !aiConfigured()) return;
  after(async () => {
    try {
      const result = await ensureArabic(post.id);
      if (result.status === "translated") {
        revalidateBlogLater(post.path);
        await pingIndexNow(articleUrls(post.path, true));
      }
    } catch (err) {
      console.error("[blog] Arabic version failed:", err instanceof Error ? err.message : err);
    }
  });
}

function snapshot(formData: FormData) {
  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) if (typeof value === "string" && key !== "id") values[key] = value;
  return values;
}

export async function savePostAction(_prev: PostFormState, formData: FormData): Promise<PostFormState> {
  const values = snapshot(formData);

  let session;
  try {
    session = await assertAccess("blog");
  } catch (err) {
    if (err instanceof AdminAuthError) return { error: err.message, values };
    throw err;
  }

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0] ?? "form")] ??= issue.message;
    return { error: "Please fix the highlighted fields.", fieldErrors, values };
  }
  const input = parsed.data;
  const status: PostStatus = input.intent;

  const id = String(formData.get("id") ?? "") || null;
  const existing = id ? await getPostAdmin(id) : null;
  if (id && !existing) return { error: "That post no longer exists.", values };

  // A published address never changes, so inbound links and rankings keep working.
  // An editor's own URL ending is kept as typed; one made from the title is shortened (slug.ts articleSlug).
  const slug = existing?.publishedAt ? existing.slug : input.slug ? slugify(input.slug) : articleSlug(input.title);
  if (!slug) return { error: "Could not build a URL from that title.", fieldErrors: { title: "Use letters or numbers." }, values };
  if (!existing?.publishedAt) {
    if (isReservedSlug(slug)) {
      return { error: "That URL is already used by the site.", fieldErrors: { slug: "Reserved (a category, page number or existing article)." }, values };
    }
    if (await isPostSlugTaken(slug, id ?? undefined)) {
      return { error: "That URL is already used by another post.", fieldErrors: { slug: "Already taken." }, values };
    }
  }
  const path = existing?.path ?? postPath(slug);

  const blocks = parseBlocks(input.body);
  const faq = parseFaq(input.faq);
  const related = parseLinks(input.related);
  const sources = parseSources(input.sources);
  const chosen = [...new Set(formData.getAll("categories").map(String))].filter((value) => blogCategories.some((category) => category.slug === value));
  // New posts have one main category; imported articles keep the (several or no) categories the old site gave them.
  const categories = existing?.legacy ? chosen : chosen.slice(0, 1);
  // A writer from src/lib/authors.ts, or none ("Automatic"): the byline then follows the category.
  const pickedAuthor = String(formData.get("author") ?? "");
  const author = isAuthorSlug(pickedAuthor) && AUTHORS[pickedAuthor].writes ? pickedAuthor : undefined;
  const seoTitle = input.seoTitle || input.title;
  const knownCover = libraryCover(input.coverUrl);
  const coverImage = input.coverUrl ? { ...knownCover, url: input.coverUrl, alt: input.coverAlt } : undefined;
  // Accept our uploaded images or an exact match from the first-party library.
  if (coverImage && !knownCover && !coverObjectPath(coverImage.url)) {
    return { error: "The cover image must be uploaded here.", fieldErrors: { coverUrl: "Upload the image again." }, values };
  }

  const check = await checkPost({ title: input.title, seoTitle, description: input.description, categories, blocks, faq, related, sources, coverImage, legacy: existing?.legacy, keywords: parseList(input.keywords), geoTerms: parseList(input.geoTerms), geo: existing?.generation?.geo });
  // Drafts may be saved incomplete; publishing needs every rule to pass.
  if (status === "published" && Object.keys(check.errors).length) {
    return { error: "This post is not ready to publish. Fix the highlighted fields, or save it as a draft.", fieldErrors: check.errors, warnings: check.warnings, values };
  }
  if (blocks.length === 0 && status === "draft" && !input.title) return { error: "Add a title first.", values };

  const now = new Date().toISOString();
  const post: Omit<Post, "id"> = {
    ...(existing ?? { origin: "manual" as const }),
    slug,
    path,
    title: input.title,
    seoTitle,
    description: input.description,
    keywords: parseList(input.keywords),
    geoTerms: parseList(input.geoTerms),
    categories,
    author,
    blocks,
    faq,
    coverImage,
    related,
    sources,
    status,
    // Stamped when first published; later edits only move updatedAt (-> dateModified).
    publishedAt: existing?.publishedAt ?? (status === "published" ? now : undefined),
    updatedAt: now,
    updatedBy: session.email,
  };

  // Publishing by hand takes the post off the weekday schedule; saving a draft keeps its date.
  if (status === "published") delete post.scheduledFor;
  const savedId = await savePost(id, post);
  // The cover was replaced or removed: its old file is no longer referenced.
  if (existing?.coverImage?.url && existing.coverImage.url !== coverImage?.url) await deleteCover(existing.coverImage.url);
  revalidateBlog(path);
  // A draft that was never live has nothing to announce.
  if (status === "published" || existing?.status === "published") pingAfter(path, Boolean(existing?.ar));
  translateAfterSave({ id: savedId, path, status });

  if (!id) redirect(`/admin/blog/${savedId}?saved=1`);
  return { saved: true, warnings: [...check.warnings, ...Object.values(status === "draft" ? check.errors : {})], values };
}

async function guard() {
  try {
    return await assertAccess("blog");
  } catch (err) {
    if (err instanceof AdminAuthError) redirect("/admin/login");
    throw err;
  }
}

/** Quick publish / unpublish from the list. Publishing re-runs the publish checks. */
export async function setPostStatusAction(formData: FormData) {
  const session = await guard();
  const id = String(formData.get("id") ?? "");
  const status = z.enum(["draft", "published"]).safeParse(formData.get("status"));
  if (!id || !status.success) return;
  const post = await getPostAdmin(id);
  if (!post) return;

  if (status.data === "published") {
    const check = await checkPost({ ...post, legacy: post.legacy });
    if (Object.keys(check.errors).length) redirect(`/admin/blog/${id}?blocked=1`);
  }

  const now = new Date().toISOString();
  // Publishing or unpublishing by hand takes the post off the weekday schedule.
  const { scheduledFor: _unscheduled, ...unscheduled } = post;
  void _unscheduled;
  await savePost(id, {
    ...unscheduled,
    status: status.data,
    publishedAt: post.publishedAt ?? (status.data === "published" ? now : undefined),
    updatedAt: now,
    updatedBy: session.email,
  });
  revalidateBlog(post.path);
  revalidatePath("/admin/blog");
  if (status.data === "published" || post.status === "published") pingAfter(post.path, Boolean(post.ar));
  translateAfterSave({ id, path: post.path, status: status.data });
}

/** Takes a draft off the weekday publishing schedule; it stays a draft. */
export async function unschedulePostAction(formData: FormData) {
  const session = await guard();
  const id = String(formData.get("id") ?? "");
  const post = id ? await getPostAdmin(id) : null;
  if (!post?.scheduledFor) return;
  const { scheduledFor: _unscheduled, ...rest } = post;
  void _unscheduled;
  await savePost(id, { ...rest, updatedAt: new Date().toISOString(), updatedBy: session.email });
  revalidatePath("/admin/blog");
}

export async function deletePostAction(formData: FormData) {
  await guard();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const post = await getPostAdmin(id);
  if (!post) return;
  await deletePost(id);
  await deleteCover(post.coverImage?.url);
  revalidateBlog(post.path);
  if (post.status === "published") pingAfter(post.path, Boolean(post.ar));
  redirect("/admin/blog");
}

/** Writes the Arabic version now (also the way to retry after an automatic attempt failed). */
export async function translateNowAction(formData: FormData) {
  await guard();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const post = await getPostAdmin(id);
  if (!post) redirect("/admin/blog");
  let outcome = "ok";
  try {
    const result = await ensureArabic(id, { force: formData.get("force") === "1" });
    if (result.status === "skipped") outcome = "skipped";
    else revalidateBlog(post.path);
  } catch (err) {
    console.error("[blog] translate failed:", err instanceof Error ? err.message : err);
    outcome = "failed";
  }
  redirect(`/admin/blog/${id}?arabic=${outcome}`);
}

/** One-time copy of the migrated WordPress articles into the portal. Safe to run again. */
export async function importLegacyAction() {
  const session = await guard();
  const result = await importLegacyArticles(session.email);
  revalidateBlog("/blog");
  redirect(`/admin/blog?imported=${result.created}`);
}

/** Files old articles that are in none of the four categories under the category they now belong to. Safe to run again. */
export async function categorizeLegacyAction() {
  await guard();
  const result = await categorizeLegacyArticles();
  revalidateBlog("/blog");
  redirect(`/admin/blog?categorised=${result.updated}`);
}
