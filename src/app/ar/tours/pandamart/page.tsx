import type { Metadata } from "next";
import { FoodpandaTourView, FOODPANDA_TOUR_PATH } from "@/components/pages/FoodpandaTourView";
import { buildMetadata } from "@/lib/seo";
import { foodpandaTourContent } from "@/content/pages/foodpanda-tour";

export const metadata: Metadata = buildMetadata({
  title: foodpandaTourContent.ar.title,
  description: foodpandaTourContent.ar.description,
  keywords: foodpandaTourContent.ar.keywords,
  path: FOODPANDA_TOUR_PATH,
  locale: "ar",
  ogImage: "/projects/foodpanda-pandamart/pandamart-game-tour-poster.jpg",
});

export default function ArabicPandamartTourPage() {
  return <FoodpandaTourView lang="ar" />;
}
