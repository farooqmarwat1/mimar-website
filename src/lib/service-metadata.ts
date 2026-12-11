import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getServiceBySlug } from "@/lib/cms";
import { serviceDetails, servicePath } from "@/lib/service-details";
import { serviceSeoAr } from "@/lib/ar/service-metadata.ar";
import { localizeServiceDetail } from "@/lib/localized-services";
import { localizeService } from "@/lib/localized-site";
import type { Locale } from "@/i18n/config";

// Titles and descriptions of the three core service pages come from Deliverable 8 (23 Nov 2026,
// SEO_MIGRATION.md point 37).
const serviceSeo: Record<string, { title: string; description: string; keywords: string[] }> = {
  "architectural-design": {
    title: "Expert Architectural Design Services | Mimar Studios",
    description: "Transform your concepts into reality with expert architectural design services. From initial sketches to complete construction documentation.",
    keywords: ["architectural design services", "concept to construction design", "architectural design firm", "construction documentation"],
  },
  "3d-visualization": {
    title: "Best 3D Visualization & Rendering Services | Mimar Studios",
    description: "Elevate your real estate projects with photorealistic 3D visualization, cinematic walkthroughs, and high-end architectural renders by Mimar Studios.",
    keywords: ["3D visualization services", "architectural visualization services", "3D rendering services", "interior rendering services", "architectural rendering"],
  },
  // Replaced the old WordPress title ("Best Interactive Services in Pakistan | Mimar") with D8.
  "interactive-services": {
    title: "Top Interactive 3D Services for Real Estate | Mimar Studios",
    description: "Engage buyers with advanced interactive services, 360 virtual tours, and web-based property walkthroughs designed for high real estate conversions.",
    keywords: ["interactive services", "VR tours", "web tours", "augmented reality real estate", "virtual reality architecture"],
  },
  "vr-360-tours": {
    // Full brand ending where it fits 60 characters (1 Dec 2026, owner: consistent "| Mimar Studios").
    title: "VR 360 Tours for Real Estate | Mimar Studios",
    description: "Immersive VR experiences and 360 virtual tours that help buyers, developers and design teams explore property before it is built.",
    keywords: ["VR 360 tours", "VR real estate", "360 virtual tour", "virtual reality architecture", "interactive services"],
  },
  "web-tours": {
    title: "Web Tours: 360 Virtual Tours for Real Estate | Mimar Studios",
    description: "Browser-based web tours with hotspots, floor-plan navigation and device-friendly property exploration.",
    keywords: ["web tours", "Web 360", "real estate virtual tour", "360 property tour", "virtual apartment tour"],
  },
  "property-explorer": {
    title: "Interactive Property Explorer for Real Estate | Mimar",
    description: "Interactive property explorer tools for browsing units, floor plans, amenities, views and availability in real time.",
    keywords: ["property explorer", "interactive real estate", "unit selector", "real estate sales tool"],
  },
  // The three sub-pages below had "{name} - Mimar Studios" and their one-line intro as the description
  // (11 Dec 2026, owner request; SEO_MIGRATION.md point 61). Deliverables 1 and 8 have no row for them and
  // Search Console shows almost no searches, so the words say what each product is and who it is for.
  "dual-screen-navigator": {
    title: "Dual Screen Navigator for Real Estate Sales | Mimar Studios",
    description: "A two-screen setup for the sales gallery: the agent runs the 3D tour on a touch panel while buyers watch units, views and availability on the big screen.",
    keywords: ["dual screen navigator", "sales gallery touch screen", "interactive sales gallery", "real estate sales tool"],
  },
  "interactive-prints": {
    title: "Interactive Prints & AR Brochures for Real Estate | Mimar Studios",
    description: "Brochures, hoardings and boards that open a 3D model of the building on a phone with augmented reality. Design, printing and the AR build in one studio.",
    keywords: ["interactive prints", "AR brochure", "interactive brochure", "augmented reality real estate"],
  },
  "smart-home": {
    title: "Virtual Smart Home Showroom for Real Estate | Mimar Studios",
    description: "An interactive 3D showroom where buyers dim the lights, close the blinds and try smart-home scenes before the home is built, on a kiosk, tablet or headset.",
    keywords: ["virtual smart home", "smart home showroom", "smart home demo", "interactive real estate"],
  },
  branding: {
    title: "Real Estate Branding & Brand Identity Services | Mimar",
    description: "Brand strategy, visual identity, guidelines and property collateral for architecture and real estate projects.",
    keywords: ["real estate branding", "property branding", "brand identity services", "real estate brand strategy"],
  },
};

export async function serviceMetadata(slug: string, lang: Locale = "en"): Promise<Metadata> {
  const rawService = await getServiceBySlug(slug);
  const rawDetail = serviceDetails[slug];
  if (!rawService && !rawDetail) return {};
  const service = rawService ? localizeService(rawService, lang) : undefined;
  const detail = rawDetail ? localizeServiceDetail(rawDetail, lang) : undefined;
  const seo = lang === "ar" ? serviceSeoAr[slug] : serviceSeo[slug];
  const suffix = lang === "ar" ? "استوديوهات معمار" : "Mimar Studios";
  return buildMetadata({
    title: seo?.title ?? `${detail?.title ?? service?.title} - ${suffix}`,
    description: seo?.description ?? detail?.intro ?? service?.description ?? "",
    path: servicePath(slug),
    keywords: seo?.keywords,
    locale: lang,
  });
}
