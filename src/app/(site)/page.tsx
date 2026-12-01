import type { Metadata } from "next";
import Hero from "@/components/hero/Hero";
import StudioIntro from "@/components/sections/StudioIntro";
import ServicesPreview from "@/components/sections/ServicesPreview";
import HomeProcess from "@/components/sections/HomeProcess";
import HomeWhy from "@/components/sections/HomeWhy";
import PortfolioGrid from "@/components/sections/PortfolioGrid";
import TeamStats from "@/components/sections/TeamStats";
import GlobalFootprint from "@/components/sections/GlobalFootprint";
import FaqSection from "@/components/sections/FaqSection";
import ContactCta from "@/components/sections/ContactCta";
import RegionalTitle from "@/components/RegionalTitle";
import { getProjects } from "@/lib/cms";
import { faqs } from "@/lib/site-config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { localizedSiteMeta } from "@/lib/localized-site";
import { LatestArticles } from "@/components/blog/ArticleExtras";

const meta = localizedSiteMeta("en");

// Same title, description and canonical as the layout fallback; set here so the
// home page gets the en/ar/x-default hreflang set that /ar points back to.
export const metadata: Metadata = buildMetadata({
  title: meta.title,
  description: meta.description,
  path: "/",
  keywords: meta.keywords,
});

// Order matches the reference design: Hero, About (studio), Services,
// Projects, Numbers (stats), CTA - then the footer. Keep this sequence when
// editing; don't reorder without checking against the reference again.
// GlobalFootprint (links to the market pages) was added after the stats for
// Deliverable 4, 19 Nov 2026. "How we work" and "Why us" (both after the portfolio) were
// added on 24 Nov 2026 (SEO_MIGRATION.md point 42).
export default async function Home() {
  const projects = await getProjects();
  const dict = getDictionary("en");

  return (
    <>
      <RegionalTitle lang="en" />
      <Hero />
      <StudioIntro dict={dict} />
      <ServicesPreview dict={dict} />
      <PortfolioGrid projects={projects} dict={dict} />
      <HomeProcess dict={dict} />
      <HomeWhy dict={dict} />
      <TeamStats dict={dict} />
      <GlobalFootprint />
      <FaqSection items={faqs} dict={dict} />
      <LatestArticles />

      <ContactCta dict={dict} content={dict.homeContactCta} />
    </>
  );
}
