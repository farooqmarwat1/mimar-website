import type { Locale } from "@/i18n/config";
import { architecturalSubServicePath } from "@/lib/architectural-sub-services";
import { servicePath } from "@/lib/service-details";

/**
 * Extra copy for /services/architectural-design/ and its /ar twin: the section
 * headings, the sectors block, the project captions and the closing call to
 * action that the shared ServiceDetailView does not carry. Content plan v3
 * (1 Dec 2026, approved). The hero line, process steps, included list and FAQs
 * live in the service record itself (src/lib/service-details.ts and
 * src/lib/ar/service-details.ar.ts) because the Service and FAQ JSON-LD read
 * them from there.
 *
 * The Arabic is new and has not had a native review yet (see ARABIC.md).
 */

/** Text with optional inline links: a plain string, or a link to a site path. */
export type Segment = string | { text: string; href: string };

type Heading = readonly [string, string];

/**
 * The extra sections of a rewritten core service page (Architectural Design, then 3D Visualization and
 * Interactive Services, 10 Dec 2026). The pages show the same sections in the same order and design.
 */
export type CoreServiceCopy = {
  /** Heading block over the service tiles. */
  tiles: { eyebrow: string; heading: Heading; body: string };
  process: { eyebrow: string; heading: Heading; moreLinkText: string; moreLinkHref: string };
  oneStudio: { eyebrow: string; heading: Heading; body: Segment[]; /** The order of work, left to right; a step with a href is a service page. */ steps: { label: string; href?: string }[] };
  sectors: { eyebrow: string; heading: Heading; items: [string, string][] };
  projects: {
    eyebrow: string;
    heading: Heading;
    /** One caption per project card, in the order of `detail.projects`: [name, role]. */
    captions: [string, string][];
    /** The other design projects, shown as cards: the kind of work and the project slugs. */
    more: { label: string; slugs: string[] }[];
    /**
     * Live tours shown as the project cards instead of `detail.projects` (Interactive Services). `page` marks a
     * Next.js page with an Arabic twin; the others are static tour exports, opened as they are.
     */
    tours?: { name: string; caption: string; href: string; image: string; page?: boolean }[];
  };
  /** A heading for the country links; without it the default 3D Visualization block is used. */
  regions?: { heading: string };
  cta: { heading: Heading; body: string };
  /** Words in the FAQ answers that link to a page, per question index. First match only. */
  faqLinks: Record<number, { text: string; href: string }[]>;
};

export type ArchitecturalDesignCopy = CoreServiceCopy;

const stagesArticle = "/blog/architecture/stages-of-architectural-design";

const en: ArchitecturalDesignCopy = {
  tiles: {
    eyebrow: "Services",
    heading: ["What we design.", "Buildings, interiors and master plans."],
    body: "Each service below has its own page. Work can start from a drone survey of the land or from a brief and a set of drawings you already have.",
  },
  process: {
    eyebrow: "Our process",
    heading: ["Our design process.", "From brief to construction documents."],
    moreLinkText: "Read more about the stages of architectural design.",
    moreLinkHref: stagesArticle,
  },
  oneStudio: {
    eyebrow: "One studio",
    heading: ["See it before you build.", "Design and 3D in one studio."],
    body: [
      "Once the layout and mood board are approved, Mimar Studios can produce ",
      { text: "renders", href: servicePath("3d-visualization") },
      ", then animation, ",
      { text: "cinematic walkthroughs", href: servicePath("cinematics") },
      ", ",
      { text: "VR 360 tours", href: servicePath("vr-360-tours") },
      " and interactive experiences, all before the construction drawings. These are quoted according to what each project needs.",
    ],
    steps: [
      { label: "Layout and mood board" },
      { label: "Renders", href: servicePath("3d-visualization") },
      { label: "Animation and walkthroughs", href: servicePath("cinematics") },
      { label: "VR 360 tours and interactive", href: servicePath("vr-360-tours") },
      { label: "Construction drawings" },
    ],
  },
  sectors: {
    eyebrow: "Sectors",
    heading: ["Who we design for.", "Residential, commercial and master plans."],
    items: [
      ["Residential", "Homes, apartment buildings and high-rises."],
      ["Commercial", "Commercial and mixed-use buildings, and café interiors."],
      ["Master planning", "Master plans for communities and public places, with renders."],
    ],
  },
  projects: {
    eyebrow: "Our work",
    heading: ["Design projects.", "Architecture, landscape and interiors."],
    captions: [
      ["NANA 222, Riyadh", "Architectural design"],
      ["DHA Multan Highrise", "Architectural design"],
      ["Abuja, Nigeria", "Architectural design and interiors"],
    ],
    more: [
      { label: "Landscape design", slugs: ["amer-al-ghurair", "amerat-park"] },
      { label: "Interior design", slugs: ["cafe-interior", "the-garden-residences", "karma-trinity", "h-and-s"] },
    ],
  },
  regions: { heading: "Where we work" },
  cta: {
    heading: ["Planning a new building?", "Talk to our architects."],
    body: "Tell us about the site and what you want to build, and we will reply with questions and next steps.",
  },
  faqLinks: {
    1: [{ text: "schematic design", href: stagesArticle }],
    2: [{ text: "interior design", href: architecturalSubServicePath("interior-design-services") }],
    3: [
      { text: "urban planning", href: architecturalSubServicePath("urban-planning") },
      { text: "drone topography survey", href: architecturalSubServicePath("smart-topography-survey") },
    ],
  },
};

const ar: ArchitecturalDesignCopy = {
  tiles: {
    eyebrow: "الخدمات",
    heading: ["ما الذي نصمّمه.", "مبانٍ وتصاميم داخلية ومخططات عامة."],
    body: "لكل خدمة أدناه صفحتها الخاصة. ويمكن أن يبدأ العمل بمسح الأرض بالطائرة المسيّرة، أو من موجزك ومخططاتك الحالية.",
  },
  process: {
    eyebrow: "مراحل العمل",
    heading: ["منهجيتنا في التصميم.", "من الموجز إلى مستندات التنفيذ."],
    moreLinkText: "اقرأ المزيد عن مراحل التصميم المعماري.",
    moreLinkHref: stagesArticle,
  },
  oneStudio: {
    eyebrow: "استوديو واحد",
    heading: ["شاهد المبنى قبل بنائه.", "التصميم والتصور في استوديو واحد."],
    body: [
      "بعد اعتماد المخطط ولوحة الإلهام، يمكن لاستوديوهات معمار إعداد ",
      { text: "الرندرات", href: servicePath("3d-visualization") },
      " ثم الرسوم المتحركة و",
      { text: "الجولات السينمائية", href: servicePath("cinematics") },
      " و",
      { text: "جولات الواقع الافتراضي 360°", href: servicePath("vr-360-tours") },
      " والتجارب التفاعلية، وكل ذلك قبل رسومات التنفيذ. ويُحدَّد سعرها حسب احتياج كل مشروع.",
    ],
    steps: [
      { label: "المخطط ولوحة الإلهام" },
      { label: "الرندرات", href: servicePath("3d-visualization") },
      { label: "الرسوم المتحركة والجولات", href: servicePath("cinematics") },
      { label: "جولات 360° والتجارب التفاعلية", href: servicePath("vr-360-tours") },
      { label: "رسومات التنفيذ" },
    ],
  },
  sectors: {
    eyebrow: "القطاعات",
    heading: ["لمن نصمّم.", "سكني وتجاري ومخططات عامة."],
    items: [
      ["السكني", "المنازل ومباني الشقق والأبراج السكنية."],
      ["التجاري", "المباني التجارية ومتعددة الاستخدام، والتصاميم الداخلية للمقاهي."],
      ["التخطيط العام", "المخططات العامة للمجمعات والوجهات العامة، مع الرندرات."],
    ],
  },
  projects: {
    eyebrow: "أعمالنا",
    heading: ["مشاريع التصميم.", "العمارة وتنسيق المواقع والتصميم الداخلي."],
    captions: [
      ["نانا 222، الرياض", "التصميم المعماري"],
      ["برج دي إتش إيه ملتان", "التصميم المعماري"],
      ["أبوجا، نيجيريا", "التصميم المعماري والداخلي"],
    ],
    more: [
      { label: "تنسيق المواقع", slugs: ["amer-al-ghurair", "amerat-park"] },
      { label: "التصميم الداخلي", slugs: ["cafe-interior", "the-garden-residences", "karma-trinity", "h-and-s"] },
    ],
  },
  regions: { heading: "أين نعمل" },
  cta: {
    heading: ["تخطط لمبنى جديد؟", "تحدّث مع معماريينا."],
    body: "أخبرنا عن الأرض وما تريد بناءه، وسنرد عليك بالأسئلة والخطوات التالية.",
  },
  faqLinks: {
    1: [{ text: "التصميم الأولي", href: stagesArticle }],
    2: [{ text: "التصميم الداخلي", href: architecturalSubServicePath("interior-design-services") }],
    3: [
      { text: "التخطيط العمراني", href: architecturalSubServicePath("urban-planning") },
      { text: "المسح الطبوغرافي", href: architecturalSubServicePath("smart-topography-survey") },
    ],
  },
};

export const architecturalDesignCopy: Record<Locale, ArchitecturalDesignCopy> = { en, ar };
