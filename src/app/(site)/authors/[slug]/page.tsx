import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AuthorView from "@/components/pages/AuthorView";
import { buildMetadata } from "@/lib/seo";
import { AUTHORS, AUTHOR_SLUGS, authorPath, isAuthorSlug } from "@/lib/authors";
import { getAuthorArticles } from "@/lib/blog-store";

// The three blog authors (src/lib/authors.ts); any other slug is a real 404.
export const dynamicParams = false;
// The article lists come from Firestore; admin saves refresh them, hourly is the safety net.
export const revalidate = 3600;

export function generateStaticParams() {
  return AUTHOR_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/authors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isAuthorSlug(slug)) return {};
  const author = AUTHORS[slug];
  return buildMetadata({
    title: `${author.name.en}, ${author.role.en} | Mimar Studios`,
    description: author.description.en,
    path: authorPath(slug),
  });
}

export default async function AuthorPage({ params }: PageProps<"/authors/[slug]">) {
  const { slug } = await params;
  if (!isAuthorSlug(slug)) notFound();
  return <AuthorView slug={slug} articles={await getAuthorArticles(slug)} />;
}
