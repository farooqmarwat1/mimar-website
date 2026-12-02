/**
 * The one service page each article points to in its "Related service" block (SEO_MIGRATION.md point 50),
 * so a blog article passes its readers, and its link value, to the page that sells what it is about.
 * The article's own words are not touched: this is a separate block under the text.
 *
 * Migrated articles are matched by path below; posts written in /admin (and AI drafts) fall back to
 * their blog category. `null` means no service fits, so the article shows no block.
 */
import type { Locale } from "@/i18n/config";

export type ServiceLink = {
  /** English path of the service page; pass it through localeHref for /ar. */
  path: string;
  label: Record<Locale, string>;
  blurb: Record<Locale, string>;
};

const SERVICES = {
  "3d-visualization": {
    path: "/services/3d-visualization",
    label: { en: "3D visualization services", ar: "خدمات التصور ثلاثي الأبعاد" },
    blurb: { en: "Photorealistic renders, walkthroughs and aerials for developers and architects.", ar: "رندر واقعي وجولات ولقطات جوية للمطورين والمعماريين." },
  },
  cinematics: {
    path: "/services/3d-visualization/cinematics",
    label: { en: "architectural walkthrough and animation services", ar: "خدمات الجولات والرسوم المتحركة المعمارية" },
    blurb: { en: "Cinematic exterior and interior films that show a building before it is built.", ar: "أفلام سينمائية للواجهات والتصاميم الداخلية تُظهر المبنى قبل بنائه." },
  },
  "vr-360-tours": {
    path: "/services/interactive-services/vr-360-tours",
    label: { en: "VR 360 tours for real estate", ar: "جولات الواقع الافتراضي 360 للعقارات" },
    blurb: { en: "Virtual tours that let buyers walk through a property before it is built.", ar: "جولات افتراضية تتيح للمشترين التجول في العقار قبل بنائه." },
  },
  "interactive-services": {
    path: "/services/interactive-services",
    label: { en: "interactive real estate services", ar: "الخدمات التفاعلية للعقارات" },
    blurb: { en: "Virtual tours, web tours and property explorers that help developers sell.", ar: "جولات افتراضية وجولات إلكترونية ومستكشف عقارات تساعد المطورين على البيع." },
  },
  "architectural-design": {
    path: "/services/architectural-design",
    label: { en: "architectural design services", ar: "خدمات التصميم المعماري" },
    blurb: { en: "From the first concept sketch to construction documentation.", ar: "من الرسم التخطيطي الأول إلى مخططات التنفيذ." },
  },
  "interior-design": {
    path: "/services/architectural-design/interior-design-services",
    label: { en: "interior design services", ar: "خدمات التصميم الداخلي" },
    blurb: { en: "Interior design concepts and documentation, shown in 3D before work starts.", ar: "أفكار تصميم داخلي ومخططات تنفيذية تُعرض ثلاثية الأبعاد قبل بدء العمل." },
  },
  branding: {
    path: "/services/branding",
    label: { en: "real estate branding services", ar: "خدمات الهوية التجارية العقارية" },
    blurb: { en: "Brand identity, guidelines and collateral for property projects.", ar: "هوية بصرية وأدلة إرشادية ومواد تسويقية للمشاريع العقارية." },
  },
  "digital-marketing": {
    path: "/services/marketing/digital-marketing",
    label: { en: "digital marketing for real estate", ar: "التسويق الرقمي للعقارات" },
    blurb: { en: "Digital campaigns that turn project visuals into enquiries.", ar: "حملات رقمية تحوّل مرئيات المشروع إلى استفسارات." },
  },
  meta: {
    path: "/meta",
    label: { en: "metaverse and XR services", ar: "خدمات الميتافيرس والواقع الممتد" },
    blurb: { en: "Augmented reality, virtual reality and web 3.0 experiences for real estate.", ar: "تجارب الواقع المعزز والافتراضي والويب 3.0 للعقارات." },
  },
} satisfies Record<string, ServiceLink>;

export type ServiceKey = keyof typeof SERVICES;

/** Migrated articles, by English path. */
export const ARTICLE_SERVICE: Record<string, ServiceKey | null> = {
  "/3d-architectural-walkthrough-services": "cinematics",
  "/3d-visualization/3d-architectural-visualization-software": "3d-visualization",
  "/3d-visualization/3d-architectural-visualization-top-faqs": "3d-visualization",
  "/3d-visualization/3d-architectural-walkthroughs": "cinematics",
  "/3d-visualization/best-3d-modelling-software": "3d-visualization",
  "/3d-visualization/hire-3d-animation-studio": "cinematics",
  "/3d-visualization/hire-3d-architectural-visualization-company": "3d-visualization",
  "/3d-visualization/how-to-create-realistic-architectural-rendering": "3d-visualization",
  "/3d-visualization/top-faqs-about-virtual-reality": "vr-360-tours",
  "/3d-visualization/why-you-need-real-estate-renders-to-sell-your-property": "3d-visualization",
  "/blog/12-faq-about-interior-design": "interior-design",
  "/blog/3d-animation-services": "cinematics",
  "/blog/3d-rendering": "3d-visualization",
  "/blog/3d-visualization/3d-exterior-visualization-services": "3d-visualization",
  "/blog/ai-architecture-rendering": "3d-visualization",
  "/blog/apartment-3d-virtual-tour": "vr-360-tours",
  "/blog/architectural-services": "architectural-design",
  "/blog/architecture/residential-vs-commercial-architecture": "architectural-design",
  "/blog/architecture/stages-of-architectural-design": "architectural-design",
  "/blog/best-architects-in-islamabad": "architectural-design",
  "/blog/brand-vs-company": "branding",
  "/blog/elements-in-interior-design": "interior-design",
  "/blog/importance-of-architectural-design-services-in-uae": "architectural-design",
  "/blog/real-estate-tech/commercial-real-estate-technology": "interactive-services",
  "/blog/rendering-techniques": "3d-visualization",
  // A city guide: no service fits it, so it shows no block.
  "/blog/top-landmarks-and-restaurants-in-islamabad": null,
  "/blog/visualizing-architecture": "3d-visualization",
  "/blog/vr-real-estate/benefits-of-virtual-tours-for-real-estate": "vr-360-tours",
  "/metaverse": "meta",
  "/metaverse-development-a-complete-guide-for-businesses": "meta",
  "/metaverse/buy-virtual-real-estate-in-metaverse": "meta",
  "/metaverse/how-to-become-a-metaverse-developer": "meta",
  "/metaverse/how-to-buy-nft": "meta",
  "/metaverse/technologies-in-metaverse": "meta",
  "/metaverse/top-6-questions-about-the-metaverse": "meta",
  "/metaverse/top-six-faqs-about-real-estate-in-the-metaverse": "meta",
  "/mimar-malaysia": "3d-visualization",
  "/technology/best-ways-to-sell-your-real-estate": "digital-marketing",
  "/technology/why-technology-is-important-in-real-estate": "interactive-services",
  "/vr-real-estate/5-ways-how-virtual-reality-is-transforming-the-real-estate-industry": "vr-360-tours",
  "/vr-real-estate/how-can-you-easily-distinguish-augmented-virtual-reality": "vr-360-tours",
  "/vr-real-estate/top-10-faqs-about-the-augmented-reality": "meta",
  "/vr-real-estate/virtual-reality-applications": "vr-360-tours",
  "/vr-real-estate/virtual-reality-in-real-estate": "vr-360-tours",
};

/** Posts written in /admin: by their blog category (src/lib/legacy-seo.ts blogCategories). */
const CATEGORY_SERVICE: Record<string, ServiceKey> = {
  "3d-visualization": "3d-visualization",
  "vr-real-estate": "vr-360-tours",
  architecture: "architectural-design",
  "real-estate-tech": "interactive-services",
};

export function articleService(article: { path: string; categories?: string[] }): ServiceLink | null {
  if (article.path in ARTICLE_SERVICE) {
    const key = ARTICLE_SERVICE[article.path];
    return key ? SERVICES[key] : null;
  }
  for (const category of article.categories ?? []) {
    const key = CATEGORY_SERVICE[category];
    if (key) return SERVICES[key];
  }
  return null;
}

export const SERVICE_PATHS: string[] = Object.values(SERVICES).map((service) => service.path);
