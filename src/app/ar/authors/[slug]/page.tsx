import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AuthorView from "@/components/pages/AuthorView";
import { buildMetadata } from "@/lib/seo";
import { AUTHORS, AUTHOR_SLUGS, authorPath, isAuthorSlug } from "@/lib/authors";
import { getAuthorArticles } from "@/lib/blog-store";

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return AUTHOR_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/ar/authors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isAuthorSlug(slug)) return {};
  const author = AUTHORS[slug];
  return buildMetadata({
    title: `${author.name.ar} - ${author.role.ar} | استوديوهات معمار`,
    description: author.description.ar,
    path: authorPath(slug),
    locale: "ar",
  });
}

export default async function ArabicAuthorPage({ params }: PageProps<"/ar/authors/[slug]">) {
  const { slug } = await params;
  if (!isAuthorSlug(slug)) notFound();
  return <AuthorView slug={slug} lang="ar" articles={await getAuthorArticles(slug, "ar")} />;
}
