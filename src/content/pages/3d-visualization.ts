import type { Locale } from "@/i18n/config";
import type { CoreServiceCopy } from "@/content/pages/architectural-design";
import { servicePath } from "@/lib/service-details";
import { threeDVisualizationSubServicePath } from "@/lib/three-d-visualization-sub-services";

/**
 * Extra copy for /services/3d-visualization/ and its /ar twin: the section headings, the line
 * under each tile, the "Who it is for" rows, the project captions and the closing call to action
 * that the shared ServiceDetailView does not carry. Content plan v3 (10 Dec 2026, approved, with
 * the general manager's answers). The page has the same sections, order and design as Architectural Design.
 * The hero line, process steps, included list and FAQs live in the
 * service record itself (src/lib/service-details.ts and src/lib/ar/service-details.ar.ts) because
 * the Service and FAQ JSON-LD read them from there.
 *
 * There is no timing, image size or format anywhere on this page: the general manager said they
 * depend on each client (10 Dec 2026). The facts row in the service record stays switched off.
 *
 * The Arabic is new and has not had a native review yet (see ARABIC.md).
 */

const renderingArticle = "/3d-visualization/how-to-create-realistic-architectural-rendering";
const views = threeDVisualizationSubServicePath("3d-views");
const aerials = threeDVisualizationSubServicePath("aerials");
const cinematics = threeDVisualizationSubServicePath("cinematics");
const vrTours = servicePath("vr-360-tours");

const en: CoreServiceCopy = {
  tiles: {
    eyebrow: "Services",
    heading: ["What we make.", "Renders, aerials and cinematic films."],
    body: "Each of our 3D visualization services below has its own page, from photorealistic stills to aerial views and films. Work starts from your floor plans, elevations or CAD files and a short brief.",
  },
  process: {
    eyebrow: "Our process",
    heading: ["How a render is made.", "From CAD drawings to final images."],
    moreLinkText: "Read how realistic architectural renders are made.",
    moreLinkHref: renderingArticle,
  },
  oneStudio: {
    eyebrow: "One studio",
    heading: ["From design to VR.", "Design, 3D and VR in one studio."],
    body: [
      "Mimar Studios is also an ",
      { text: "architectural design", href: servicePath("architectural-design") },
      " studio, so renders can start while the design is still being finalised. Once the design and the renders are approved, the project can go on to ",
      { text: "VR 360 tours", href: vrTours },
      " and ",
      { text: "interactive experiences", href: servicePath("interactive-services") },
      ". Each is quoted according to what the project needs.",
    ],
    steps: [
      { label: "Architectural design", href: servicePath("architectural-design") },
      { label: "Renders", href: views },
      { label: "Aerials", href: aerials },
      { label: "Cinematic films", href: cinematics },
      { label: "VR 360 tours and interactive", href: vrTours },
    ],
  },
  sectors: {
    eyebrow: "Who it is for",
    heading: ["Who we make renders for.", "Developers, architects and designers."],
    items: [
      ["Real estate developers", "Off-plan sales: brochures, sales centres, listings and launch films, before the building is finished."],
      ["Architects", "Client presentations and design reviews, with views that show the massing, the materials and the light."],
      ["Interior designers", "Finishes, furniture and lighting seen in the room before anything is ordered."],
    ],
  },
  projects: {
    eyebrow: "Our work",
    heading: ["3D visualization projects.", "Dubai, Miami, Karachi, Lahore and Islamabad."],
    captions: [
      ["Aark Residences, Dubai", "Exterior renders"],
      ["Divine Golf, Dubai", "Dusk and night renders"],
      ["Divine Residencia, Dubai", "Exterior and aerial renders"],
      ["Amer Al Ghurair, Dubai", "Renders and a cinematic film"],
      ["Nomi Downtown, Miami", "Aerial and street renders"],
      ["HMR, Karachi", "Waterfront renders, day and night"],
      ["Lake City, Lahore", "Residential tower renders"],
      ["Faisal Hills, Islamabad", "Master plan aerials"],
      ["Faisal Town II, Islamabad", "Master plan renders and a film"],
    ],
    more: [],
  },
  cta: {
    heading: ["Have drawings ready?", "Get a quote for your renders."],
    body: "Send the plans and the views you need, and we will reply with a price and a timeline.",
  },
  faqLinks: {
    0: [
      { text: "interior and exterior renders", href: views },
      { text: "aerial and context views", href: aerials },
      { text: "cinematic walkthrough", href: cinematics },
      { text: "VR 360 tours", href: vrTours },
    ],
  },
};

const ar: CoreServiceCopy = {
  tiles: {
    eyebrow: "الخدمات",
    heading: ["ما الذي ننتجه.", "رندر ولقطات جوية وأفلام سينمائية."],
    body: "لكل خدمة من خدمات التصور ثلاثي الأبعاد أدناه صفحتها الخاصة، من رندر معماري خارجي ثلاثي الأبعاد وصور داخلية واقعية إلى اللقطات الجوية والأفلام. ويبدأ العمل من المساقط والواجهات أو ملفات CAD مع موجز قصير.",
  },
  process: {
    eyebrow: "مراحل العمل",
    heading: ["كيف يُصنع الرندر.", "من مخططات CAD إلى الصور النهائية."],
    moreLinkText: "اقرأ كيف يُصنع رندر معماري واقعي.",
    moreLinkHref: renderingArticle,
  },
  oneStudio: {
    eyebrow: "استوديو واحد",
    heading: ["من التصميم إلى الواقع الافتراضي.", "التصميم والتصور والواقع الافتراضي في استوديو واحد."],
    body: [
      "استوديوهات معمار استوديو ",
      { text: "للتصميم المعماري", href: servicePath("architectural-design") },
      " أيضاً، لذلك يمكن أن يبدأ الرندر قبل اعتماد التصميم النهائي، فتتحول التصاميم المعمارية إلى صور ثلاثية الأبعاد مبكراً. وبعد اعتماد التصميم والرندرات، يمكن أن ينتقل المشروع إلى ",
      { text: "جولات الواقع الافتراضي 360°", href: vrTours },
      " و",
      { text: "التجارب التفاعلية", href: servicePath("interactive-services") },
      ". ويُحدَّد سعر كل منها حسب احتياج المشروع.",
    ],
    steps: [
      { label: "التصميم المعماري", href: servicePath("architectural-design") },
      { label: "الرندر", href: views },
      { label: "اللقطات الجوية", href: aerials },
      { label: "الأفلام السينمائية", href: cinematics },
      { label: "جولات 360° والتجارب التفاعلية", href: vrTours },
    ],
  },
  sectors: {
    eyebrow: "لمن نعمل",
    heading: ["لمن ننتج الرندر.", "المطورون والمعماريون والمصممون."],
    items: [
      ["المطورون العقاريون", "البيع على الخارطة: كتيبات ومراكز مبيعات وإعلانات عقارية وأفلام إطلاق، قبل اكتمال المبنى."],
      ["المعماريون", "عروض العملاء ومراجعات التصميم، بلقطات توضح الكتلة والخامات والإضاءة."],
      ["مصممو الديكور الداخلي", "تصميم داخلي ثلاثي الأبعاد يُظهر التشطيبات والأثاث والإضاءة داخل الغرفة قبل طلب أي شيء."],
    ],
  },
  projects: {
    eyebrow: "أعمالنا",
    heading: ["مشاريع التصور ثلاثي الأبعاد.", "دبي وميامي وكراتشي ولاهور وإسلام آباد."],
    captions: [
      ["آرك ريزيدنسز، دبي", "رندر خارجي"],
      ["ديفاين جولف، دبي", "رندر عند الغروب وليلاً"],
      ["ديفاين ريزيدنسيا، دبي", "رندر خارجي ولقطات جوية"],
      ["عامر الغرير، دبي", "رندر وفيلم سينمائي"],
      ["نومي داون تاون، ميامي", "لقطات جوية ورندر للشارع"],
      ["إتش إم آر، كراتشي", "رندر الواجهة البحرية نهاراً وليلاً"],
      ["ليك سيتي، لاهور", "رندر الأبراج السكنية"],
      ["تلال فيصل، إسلام آباد", "لقطات جوية للمخطط العام"],
      ["فيصل تاون 2، إسلام آباد", "رندر المخطط العام وفيلم"],
    ],
    more: [],
  },
  cta: {
    heading: ["مخططاتك جاهزة؟", "احصل على عرض سعر للرندر."],
    body: "أرسل المخططات واللقطات التي تحتاجها، وسنرد عليك بالسعر والمدة.",
  },
  faqLinks: {
    0: [
      { text: "رندر معماري واقعي للمساحات الداخلية والخارجية", href: views },
      { text: "لقطات جوية وسياقية", href: aerials },
      { text: "جولات معمارية سينمائية", href: cinematics },
      { text: "جولات الواقع الافتراضي 360°", href: vrTours },
    ],
  },
};

export const threeDVisualizationCopy: Record<Locale, CoreServiceCopy> = { en, ar };
