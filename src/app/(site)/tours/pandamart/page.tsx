import type { Metadata } from "next";
import { FoodpandaTourView, FOODPANDA_TOUR_PATH } from "@/components/pages/FoodpandaTourView";
import { buildMetadata } from "@/lib/seo";
import { foodpandaTourContent } from "@/content/pages/foodpanda-tour";

// The old WordPress /tours/pandamart/ page (Unity WebGL player, Search Console: 541 impressions,
// 20 clicks in 16 months). Real page again at the same URL; /tours/foodpanda/ redirects here.
export const metadata: Metadata = buildMetadata({
  title: foodpandaTourContent.en.title,
  description: foodpandaTourContent.en.description,
  keywords: foodpandaTourContent.en.keywords,
  path: FOODPANDA_TOUR_PATH,
  ogImage: "/projects/foodpanda-pandamart/pandamart-game-tour-poster.jpg",
});

export default function PandamartTourPage() {
  return <FoodpandaTourView />;
}
