import type { Locale } from "@/i18n/config";
import type { CoreServiceCopy } from "@/content/pages/architectural-design";
import { servicePath } from "@/lib/service-details";
import { threeDVisualizationSubServicePath } from "@/lib/three-d-visualization-sub-services";

/**
 * Extra copy for /services/interactive-services/ and its /ar twin: the section headings, the "Who it is for"
 * rows, the live tour cards and the closing call to action that the shared ServiceDetailView does not carry.
 * Content plan v2 (10 Dec 2026, approved by the owner for a local build). The page has the same sections,
 * order and design as Architectural Design and 3D Visualization. The hero line, process steps, included list
 * and FAQs live in the service record itself (src/lib/service-details.ts and src/lib/ar/service-details.ar.ts)
 * because the Service and FAQ JSON-LD read them from there.
 *
 * The six sub-service tiles come from the service cards (src/lib/service-cards.ts); on this page they show the
 * picture and title only, so the words of their old lines are in the text over the tiles.
 *
 * The projects are the studio's live tours, already public on mim.archi and in the sitemap. Gardenia Livings
 * and UD Courtyard have no project page but stay: the owner wants every live tour shown (10 Dec 2026). No tour
 * or video was found for Karma Trinity or The Garden Residences, so they are not on this page.
 *
 * No timings or prices, as on the other core pages. The Arabic is new and has not had a native review yet
 * (see ARABIC.md); the product names follow the Arabic sub-page titles.
 */

const virtualToursArticle = "/blog/vr-real-estate/benefits-of-virtual-tours-for-real-estate";
const vrTours = servicePath("vr-360-tours");
const webTours = servicePath("web-tours");
const dualScreen = servicePath("dual-screen-navigator");
const prints = servicePath("interactive-prints");
const explorer = servicePath("property-explorer");
const smartHome = servicePath("smart-home");

/** Live tour cards. Static Pano2VR exports open as they are; the Pandamart page has an Arabic twin. */
const tourLinks = {
  hmr: { href: "/tours/hmr/penthouse", image: "/tours/hmr/penthouse/penthouse-lounge.jpg" },
  the360: { href: "/tours/the360residences/one-bed", image: "/tours/the360residences/one-bed/preview.jpg" },
  aurum: { href: "/tours/aurumone/2-bed-apartment", image: "/tours/aurumone/2-bed-apartment/preview.jpg" },
  pandamart: { href: "/tours/pandamart", image: "/projects/foodpanda-pandamart/pandamart-game-tour-poster.jpg", page: true },
  gardenia: { href: "/gardenialivings-onebed", image: "/tours/gardenialivings/onebed/preview.jpg" },
  ud: { href: "/ud-courtyard-type-d", image: "/tours/ud-courtyard/type-d/preview.jpg" },
};

const en: CoreServiceCopy = {
  tiles: {
    eyebrow: "Services",
    heading: ["What we build.", "Tours, sales tools and AR."],
    body: "Each of our interactive architectural services below has its own page. They are built from the project’s 3D model and open on a phone, in a web browser, on a VR headset or on a touch screen in the sales gallery.",
  },
  process: {
    eyebrow: "Our process",
    heading: ["How we build it.", "From drawings to a live tour."],
    moreLinkText: "Read the benefits of virtual tours for real estate.",
    moreLinkHref: virtualToursArticle,
  },
  oneStudio: {
    eyebrow: "One studio",
    heading: ["One model, every format.", "Design, renders and VR in one studio."],
    body: [
      "Mimar Studios also designs buildings and makes the ",
      { text: "renders", href: servicePath("3d-visualization") },
      " and ",
      { text: "films", href: threeDVisualizationSubServicePath("cinematics") },
      ", so once the design and renders are approved, the tour is built from the same 3D model. The project can then be shown in a ",
      { text: "web tour", href: webTours },
      ", in VR at the sales gallery and on ",
      { text: "printed brochures", href: prints },
      ". Each of our interactive services is quoted according to what the project needs.",
    ],
    steps: [
      { label: "Architectural design", href: servicePath("architectural-design") },
      { label: "Renders", href: servicePath("3d-visualization") },
      { label: "Cinematic films", href: threeDVisualizationSubServicePath("cinematics") },
      { label: "VR 360 and web tours", href: vrTours },
      { label: "Property explorer", href: explorer },
    ],
  },
  sectors: {
    eyebrow: "Who it is for",
    heading: ["Who we build for.", "Developers, brokers and architects."],
    items: [
      ["Real estate developers", "Real estate virtual walkthroughs for off-plan sales: buyers move through the unit online or in the sales gallery, and pick it by floor, view and availability."],
      ["Brokers and sales teams", "A link to a 360 virtual property tour that a buyer abroad can open on a phone, and a two-screen setup in the gallery where the agent drives and the buyer watches."],
      ["Architects and designers", "An architectural VR walkthrough lets the client stand in the room at full scale while the design can still change."],
    ],
  },
  projects: {
    eyebrow: "Our work",
    heading: ["Interactive projects.", "Open a live tour."],
    captions: [],
    tours: [
      { ...tourLinks.hmr, name: "HMR, Karachi", caption: "Six VR 360 apartment and penthouse tours" },
      { ...tourLinks.the360, name: "360 Residences", caption: "Three apartment tours: one-bed, two-bed and loft" },
      { ...tourLinks.aurum, name: "Aurum One", caption: "Two- and three-bed apartment tours" },
      { ...tourLinks.pandamart, name: "Foodpanda Pandamart", caption: "Rider game, office tour and VR meeting room" },
      { ...tourLinks.gardenia, name: "Gardenia Livings", caption: "One- and two-bed apartment tours" },
      { ...tourLinks.ud, name: "UD Courtyard", caption: "Tours of four unit types" },
    ],
    more: [],
  },
  regions: { heading: "Where we work" },
  cta: {
    heading: ["Want buyers to walk through it?", "Ask for a live demo."],
    body: "Send your drawings and tell us where buyers will see the project. We will send a live tour to try and a quote for the interactive services you need.",
  },
  faqLinks: {
    0: [
      { text: "VR 360 tours", href: vrTours },
      { text: "web tours", href: webTours },
      { text: "dual screen navigator", href: dualScreen },
      { text: "interactive prints", href: prints },
      { text: "property explorer", href: explorer },
      { text: "virtual smart home", href: smartHome },
    ],
    1: [
      { text: "interactive prints", href: prints },
      { text: "virtual reality real estate tours", href: vrTours },
    ],
    2: [
      { text: "Web tours", href: webTours },
      { text: "property explorer", href: explorer },
    ],
  },
};

const ar: CoreServiceCopy = {
  tiles: {
    eyebrow: "الخدمات",
    heading: ["ما الذي نبنيه.", "جولات وأدوات مبيعات وواقع معزز."],
    body: "لكل خدمة من الخدمات التفاعلية المعمارية أدناه صفحتها الخاصة. تُبنى من النموذج ثلاثي الأبعاد للمشروع، وتعمل على الهاتف أو في المتصفح أو بنظارة الواقع الافتراضي أو على شاشة لمس في صالة المبيعات.",
  },
  process: {
    eyebrow: "مراحل العمل",
    heading: ["كيف نبنيها.", "من المخططات إلى جولة جاهزة."],
    moreLinkText: "اقرأ فوائد الجولات الافتراضية للعقارات.",
    moreLinkHref: virtualToursArticle,
  },
  oneStudio: {
    eyebrow: "استوديو واحد",
    heading: ["نموذج واحد لكل الصيغ.", "التصميم والرندر والواقع الافتراضي في استوديو واحد."],
    body: [
      "استوديوهات معمار تصمم المباني وتنتج ",
      { text: "الرندر", href: servicePath("3d-visualization") },
      " و",
      { text: "الأفلام", href: threeDVisualizationSubServicePath("cinematics") },
      " أيضاً، لذلك بعد اعتماد التصميم والرندرات تُبنى الجولة من النموذج ثلاثي الأبعاد نفسه. ثم يُعرض المشروع في ",
      { text: "جولة إلكترونية", href: webTours },
      "، وبالواقع الافتراضي في صالة المبيعات، وعلى ",
      { text: "الكتيبات المطبوعة", href: prints },
      ". ويُحدَّد سعر كل خدمة من خدماتنا التفاعلية حسب احتياج المشروع.",
    ],
    steps: [
      { label: "التصميم المعماري", href: servicePath("architectural-design") },
      { label: "الرندر", href: servicePath("3d-visualization") },
      { label: "الأفلام السينمائية", href: threeDVisualizationSubServicePath("cinematics") },
      { label: "جولات 360 والجولات الإلكترونية", href: vrTours },
      { label: "مستكشف العقارات", href: explorer },
    ],
  },
  sectors: {
    eyebrow: "لمن نعمل",
    heading: ["لمن نبني.", "المطورون والوسطاء والمعماريون."],
    items: [
      ["المطورون العقاريون", "جولات افتراضية للمشاريع العقارية على المخطط: يتنقّل المشتري داخل الوحدة عبر الإنترنت أو في صالة المبيعات، ويختارها حسب الطابق والإطلالة والتوفر."],
      ["الوسطاء وفرق المبيعات", "رابط لجولة افتراضية 360 درجة يفتحه المشتري في الخارج على هاتفه، وشاشتان في صالة المبيعات: يتحكم الوكيل بواحدة ويشاهد المشتري الأخرى."],
      ["المعماريون والمصممون", "جولة واقع افتراضي معمارية تضع العميل داخل الغرفة بمقياسها الحقيقي، بينما لا يزال التصميم قابلاً للتعديل."],
    ],
  },
  projects: {
    eyebrow: "أعمالنا",
    heading: ["مشاريع تفاعلية.", "افتح جولة حيّة."],
    captions: [],
    tours: [
      { ...tourLinks.hmr, name: "إتش إم آر، كراتشي", caption: "ست جولات واقع افتراضي 360 لشقق وبنتهاوس" },
      { ...tourLinks.the360, name: "360 ريزيدنسز", caption: "ثلاث جولات لشقق: غرفة، غرفتان، ولوفت" },
      { ...tourLinks.aurum, name: "أوروم ون", caption: "جولات لشقق بغرفتين وثلاث غرف" },
      { ...tourLinks.pandamart, name: "فودباندا باندامارت", caption: "لعبة للدراجين وجولة في المكتب وقاعة اجتماعات افتراضية" },
      { ...tourLinks.gardenia, name: "غاردينيا ليفينغز", caption: "جولات لشقق بغرفة وغرفتين" },
      { ...tourLinks.ud, name: "يو دي كورتيارد", caption: "جولات لأربعة أنواع من الوحدات" },
    ],
    more: [],
  },
  regions: { heading: "أين نعمل" },
  cta: {
    heading: ["تريد أن يتجول المشترون في مشروعك؟", "اطلب عرضاً حياً."],
    body: "أرسل مخططاتك وأخبرنا أين سيرى المشترون المشروع. سنرسل لك جولة حيّة لتجربتها مع عرض سعر للخدمات التفاعلية التي تحتاجها.",
  },
  faqLinks: {
    0: [
      { text: "جولات الواقع الافتراضي 360", href: vrTours },
      { text: "الجولات الإلكترونية", href: webTours },
      { text: "شاشة العرض المزدوجة التفاعلية", href: dualScreen },
      { text: "المطبوعات التفاعلية", href: prints },
      { text: "مستكشف العقارات", href: explorer },
      { text: "المنزل الذكي الافتراضي", href: smartHome },
    ],
    1: [
      { text: "مطبوعاتنا التفاعلية", href: prints },
      { text: "جولات الواقع الافتراضي", href: vrTours },
    ],
    2: [
      { text: "الجولات الإلكترونية", href: webTours },
      { text: "مستكشف العقارات", href: explorer },
    ],
  },
};

export const interactiveServicesCopy: Record<Locale, CoreServiceCopy> = { en, ar };
