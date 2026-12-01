import { blocksToText } from "@/lib/content-blocks";
import { faqToText, linksToText, listToText, sourcesToText } from "@/lib/post-fields";
import type { PostFormInitial } from "@/components/admin/PostForm";
import type { Post } from "@/lib/posts";
import { selectBlogCover } from "@/lib/blog-covers";

export function postToFormValues(post: Post): PostFormInitial {
  const cover = post.coverImage ?? (post.origin === "ai" ? selectBlogCover({ title: post.title, category: post.categories[0] }) : undefined);
  return {
    id: post.id,
    scheduledFor: post.scheduledFor,
    title: post.title,
    slug: post.slug,
    path: post.path,
    legacy: Boolean(post.legacy),
    slugLocked: Boolean(post.publishedAt),
    seoTitle: post.seoTitle,
    description: post.description,
    categories: post.categories,
    author: post.author ?? "",
    keywords: listToText(post.keywords),
    geoTerms: listToText(post.geoTerms),
    body: blocksToText(post.blocks),
    faq: faqToText(post.faq),
    related: linksToText(post.related),
    sources: sourcesToText(post.sources),
    coverUrl: cover?.url ?? "",
    coverAlt: cover?.alt ?? "",
    status: post.status,
    origin: post.origin,
    notes: post.generation?.notes ?? [],
  };
}

export const emptyPostForm: PostFormInitial = {
  title: "",
  slug: "",
  path: "",
  legacy: false,
  slugLocked: false,
  seoTitle: "",
  description: "",
  categories: [],
  author: "",
  keywords: "",
  geoTerms: "",
  body: "",
  faq: "",
  related: "",
  sources: "",
  coverUrl: "",
  coverAlt: "",
  status: "draft",
  origin: "manual",
  notes: [],
};
