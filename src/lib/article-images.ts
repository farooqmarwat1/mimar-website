/**
 * Hero pictures for the migrated articles and the closing-banner pictures, supplied by the owner
 * (30 Nov 2026). File names follow reports/blog-image-briefs-2026-11-30.md. Each alt starts with the
 * article's keyword (or a ranking Search Console query) and then says what the picture shows. They
 * are illustrations, so no alt calls them Mimar work.
 */
export type ArticleImage = { src: string; en: string; ar: string };

/** By article path. The Arabic article uses the same picture. */
export const ARTICLE_COVERS: Record<string, ArticleImage> = {
  "/3d-architectural-walkthrough-services": { src: "/blog/covers/3d-architectural-walkthrough-services.webp", en: "3D architectural walkthrough services: the view through a villa entrance toward the garden", ar: "خدمات التجوال المعماري ثلاثي الأبعاد: المشهد من مدخل فيلا نحو الحديقة" },
  "/3d-visualization/3d-architectural-visualization-software": { src: "/blog/covers/3d-visualization-software.webp", en: "3D architectural visualization software: a villa model and its render on two monitors", ar: "برامج التصور المعماري ثلاثي الأبعاد: نموذج فيلا والرندر الخاص به على شاشتين" },
  "/3d-visualization/3d-architectural-visualization-top-faqs": { src: "/blog/covers/3d-visualization-faqs.webp", en: "3D architectural visualization FAQs: a client and a designer reviewing a villa render on a large screen", ar: "أسئلة شائعة عن التصور المعماري ثلاثي الأبعاد: عميل ومصممة يراجعان رندر فيلا على شاشة كبيرة" },
  "/3d-visualization/3d-architectural-walkthroughs": { src: "/blog/covers/why-developers-want-walkthroughs.webp", en: "3D architectural walkthroughs for property developers: a sales lounge watching a tour of an unbuilt tower", ar: "التجوال المعماري لمطوري العقارات: صالة مبيعات تشاهد جولة في برج قيد التصميم" },
  "/3d-visualization/best-3d-modelling-software": { src: "/blog/covers/best-3d-modelling-software.webp", en: "Best 3D modelling software for architecture: a tower wireframe model on a monitor", ar: "أفضل برامج النمذجة ثلاثية الأبعاد للعمارة: نموذج سلكي لبرج على الشاشة" },
  "/3d-visualization/hire-3d-animation-studio": { src: "/blog/covers/hire-3d-animation-studio.webp", en: "Hire a 3D animation studio: a team working on architectural animation at their screens", ar: "توظيف استوديو رسوم متحركة ثلاثية الأبعاد: فريق يعمل على تحريك معماري أمام الشاشات" },
  "/3d-visualization/hire-3d-architectural-visualization-company": { src: "/blog/covers/hire-visualization-company.webp", en: "Hire a 3D architectural visualization company: drawings on a meeting table beside the render of the same tower", ar: "توظيف شركة تصور معماري ثلاثي الأبعاد: مخططات على طاولة اجتماعات بجانب رندر البرج نفسه" },
  "/3d-visualization/how-to-create-realistic-architectural-rendering": { src: "/blog/covers/realistic-architectural-rendering.webp", en: "Realistic architectural rendering: a modern house at dusk with wet paving and warm interior light", ar: "الرندر المعماري الواقعي: منزل عصري عند الغسق بأرضية مبللة وإضاءة داخلية دافئة" },
  "/3d-visualization/top-faqs-about-virtual-reality": { src: "/blog/covers/vr-faqs.webp", en: "Virtual reality FAQs: a man wearing a VR headset with his hands raised", ar: "أسئلة شائعة عن الواقع الافتراضي: رجل يرتدي نظارة واقع افتراضي ويرفع يديه" },
  "/3d-visualization/why-you-need-real-estate-renders-to-sell-your-property": { src: "/blog/covers/renders-to-sell-property.webp", en: "Real estate renders to sell property: a couple viewing a render of apartments in a sales office", ar: "رندر العقارات للبيع: زوجان يشاهدان رندر شقق في مكتب المبيعات" },
  "/blog/12-faq-about-interior-design": { src: "/blog/covers/faq-interior-design.webp", en: "Interior design FAQs: fabric, wood and stone samples in front of a finished living room", ar: "أسئلة شائعة عن التصميم الداخلي: عينات أقمشة وخشب وحجر أمام غرفة معيشة جاهزة" },
  "/blog/3d-animation-services": { src: "/blog/covers/3d-animation-services.webp", en: "3D animation services: an animator editing a fly-through of a residential tower on a studio screen", ar: "خدمات الرسوم المتحركة ثلاثية الأبعاد: مصمم يعمل على جولة متحركة لبرج سكني على شاشة الاستوديو" },
  "/blog/3d-rendering": { src: "/blog/covers/3d-rendering.webp", en: "3D rendering services: an apartment building shown half as a wireframe model and half as a photorealistic render", ar: "خدمات الرندر ثلاثي الأبعاد: مبنى سكني نصفه نموذج سلكي ونصفه رندر واقعي" },
  "/blog/3d-visualization/3d-exterior-visualization-services": { src: "/blog/covers/3d-exterior-visualization.webp", en: "3D exterior visualization services: a landscaped villa with a pool and palm trees at sunset", ar: "خدمات التصور الخارجي ثلاثي الأبعاد: فيلا بحديقة ومسبح وأشجار نخيل عند الغروب" },
  "/blog/ai-architecture-rendering": { src: "/blog/covers/ai-architecture-rendering.webp", en: "AI architecture rendering: a pencil sketch turning into a lit 3D apartment building", ar: "الرندر المعماري بالذكاء الاصطناعي: رسم بالقلم يتحول إلى مبنى سكني ثلاثي الأبعاد مضاء" },
  "/blog/apartment-3d-virtual-tour": { src: "/blog/covers/apartment-virtual-tour.webp", en: "Apartment 3D virtual tour: a tablet showing a 360 tour inside a furnished living room", ar: "جولة افتراضية ثلاثية الأبعاد للشقق: جهاز لوحي يعرض جولة 360 داخل غرفة معيشة مفروشة" },
  "/blog/architectural-services": { src: "/blog/covers/architectural-services.webp", en: "Architectural services: an architect drawing on plans beside a scale model", ar: "الخدمات المعمارية: معماري يرسم على المخططات بجانب مجسم" },
  "/blog/architecture/residential-vs-commercial-architecture": { src: "/blog/covers/residential-vs-commercial.webp", en: "Residential vs commercial architecture: apartment buildings facing a glass office block", ar: "العمارة السكنية مقابل التجارية: مبانٍ سكنية مقابل مبنى مكاتب زجاجي" },
  "/blog/architecture/stages-of-architectural-design": { src: "/blog/covers/stages-of-architectural-design.webp", en: "Stages of architectural design: hand sketches, floor plans, a scale model and the finished render on a desk", ar: "مراحل التصميم المعماري: رسومات يدوية ومخططات ومجسم والرندر النهائي على مكتب" },
  "/blog/best-architects-in-islamabad": { src: "/blog/covers/best-architects-islamabad.webp", en: "Best architects in Islamabad: a modern house below green hills at dusk", ar: "أفضل المعماريين في إسلام آباد: منزل عصري أسفل تلال خضراء عند الغسق" },
  "/blog/brand-vs-company": { src: "/blog/covers/brand-vs-company.webp", en: "Brand vs company: blank stationery and packaging in one colour system", ar: "العلامة التجارية مقابل الشركة: قرطاسية وعبوات بلا شعارات بنظام ألوان واحد" },
  "/blog/elements-in-interior-design": { src: "/blog/covers/elements-in-interior-design.webp", en: "Elements in interior design: colour, texture and light in a living room with material samples on a table", ar: "عناصر التصميم الداخلي: الألوان والملمس والإضاءة في غرفة معيشة مع عينات مواد على الطاولة" },
  "/blog/importance-of-architectural-design-services-in-uae": { src: "/blog/covers/design-services-uae.webp", en: "Architectural design services in UAE: a contemporary building overlooking the Dubai skyline at sunset", ar: "خدمات التصميم المعماري في الإمارات: مبنى معاصر يطل على أفق دبي عند الغروب" },
  "/blog/real-estate-tech/commercial-real-estate-technology": { src: "/blog/covers/proptech-trends.webp", en: "Commercial real estate technology (PropTech): a building dashboard on a tablet in front of an office tower", ar: "تقنيات العقارات التجارية: لوحة بيانات مبنى على جهاز لوحي أمام برج مكاتب" },
  "/blog/rendering-techniques": { src: "/blog/covers/rendering-techniques.webp", en: "Rendering techniques: the same living room as a clay model, a lighting pass and the final render", ar: "تقنيات الرندر: غرفة معيشة واحدة كنموذج أبيض ثم مرحلة الإضاءة ثم الرندر النهائي" },
  "/blog/visualizing-architecture": { src: "/blog/covers/visualizing-architecture.webp", en: "Architectural visualization: an aerial view of a planned district with one building highlighted", ar: "التصور المعماري: منظر جوي لحي مخطط مع إبراز أحد المباني" },
  "/blog/vr-real-estate/benefits-of-virtual-tours-for-real-estate": { src: "/blog/covers/benefits-of-virtual-tours.webp", en: "Virtual tours for real estate: a woman exploring an apartment tour on a laptop at home", ar: "الجولات الافتراضية للعقارات: امرأة تستكشف جولة في شقة على حاسوب محمول في المنزل" },
  "/metaverse": { src: "/blog/covers/metaverse.webp", en: "The metaverse: a virtual city with highlighted land plots, walkways and water", ar: "الميتافيرس: مدينة افتراضية بقطع أراضٍ مضيئة وممرات ومياه" },
  "/metaverse-development-a-complete-guide-for-businesses": { src: "/blog/covers/metaverse-development-guide.webp", en: "Metaverse development: a virtual office taking shape from wireframe blocks", ar: "تطوير الميتافيرس: مكتب افتراضي يتشكل من كتل سلكية" },
  "/metaverse/buy-virtual-real-estate-in-metaverse": { src: "/blog/covers/buy-virtual-real-estate.webp", en: "Buy virtual real estate in the metaverse: a grid of virtual plots with one highlighted house", ar: "شراء العقارات الافتراضية في الميتافيرس: شبكة قطع أراضٍ افتراضية مع منزل مميز" },
  "/metaverse/how-to-become-a-metaverse-developer": { src: "/blog/covers/metaverse-developer.webp", en: "Become a metaverse developer: a developer building a virtual house across several screens", ar: "كيف تصبح مطور ميتافيرس: مطور يبني منزلاً افتراضياً على عدة شاشات" },
  "/metaverse/how-to-buy-nft": { src: "/blog/covers/how-to-buy-nft.webp", en: "How to buy an NFT: an abstract digital artwork in a frame floating above a phone", ar: "كيفية شراء NFT: عمل فني رقمي مجرد في إطار يطفو فوق هاتف" },
  "/metaverse/technologies-in-metaverse": { src: "/blog/covers/metaverse-technologies.webp", en: "Technologies driving the metaverse: a VR headset and a phone linked to a floating virtual house", ar: "تقنيات الميتافيرس: نظارة واقع افتراضي وهاتف متصلان بمنزل افتراضي طافٍ" },
  "/metaverse/top-6-questions-about-the-metaverse": { src: "/blog/covers/metaverse-questions.webp", en: "Questions about the metaverse: avatars walking through a virtual plaza at sunset", ar: "أسئلة عن الميتافيرس: شخصيات افتراضية تتجول في ساحة افتراضية عند الغروب" },
  "/metaverse/top-six-faqs-about-real-estate-in-the-metaverse": { src: "/blog/covers/metaverse-real-estate-faqs.webp", en: "Metaverse real estate FAQs: visitors at a virtual showroom", ar: "أسئلة شائعة عن عقارات الميتافيرس: زوار في صالة عرض افتراضية" },
  "/mimar-malaysia": { src: "/blog/covers/mimar-malaysia.webp", en: "3D visualization in Malaysia: a tropical modern building facing the Kuala Lumpur skyline", ar: "التصور ثلاثي الأبعاد في ماليزيا: مبنى استوائي عصري مقابل أفق كوالالمبور" },
  "/technology/best-ways-to-sell-your-real-estate": { src: "/blog/covers/ways-to-sell-real-estate.webp", en: "Ways to sell real estate: a sales gallery with a scale model of a development and large screens", ar: "طرق بيع العقارات: صالة مبيعات بمجسم للمشروع وشاشات كبيرة" },
  "/technology/why-technology-is-important-in-real-estate": { src: "/blog/covers/technology-in-real-estate.webp", en: "Technology in real estate: a phone showing a 3D apartment plan above a printed floor plan", ar: "التقنية في العقارات: هاتف يعرض مخطط شقة ثلاثي الأبعاد فوق مخطط مطبوع" },
  "/vr-real-estate/5-ways-how-virtual-reality-is-transforming-the-real-estate-industry": { src: "/blog/covers/vr-transforming-real-estate.webp", en: "Virtual reality in the real estate industry: a buyer in a VR headset with a sales advisor showing the apartment on screen", ar: "الواقع الافتراضي في قطاع العقارات: مشترٍ بنظارة واقع افتراضي ومستشارة مبيعات تعرض الشقة على الشاشة" },
  "/vr-real-estate/how-can-you-easily-distinguish-augmented-virtual-reality": { src: "/blog/covers/ar-vs-vr.webp", en: "Augmented reality vs virtual reality: a phone showing a 3D building beside a woman in a VR headset", ar: "الواقع المعزز مقابل الافتراضي: هاتف يعرض مبنى ثلاثي الأبعاد بجانب امرأة بنظارة واقع افتراضي" },
  "/vr-real-estate/top-10-faqs-about-the-augmented-reality": { src: "/blog/covers/ar-faqs.webp", en: "Augmented reality in real estate: a phone camera placing a 3D tower on an empty plot", ar: "الواقع المعزز في العقارات: كاميرا هاتف تضع برجاً ثلاثي الأبعاد على أرض فارغة" },
  "/vr-real-estate/virtual-reality-applications": { src: "/blog/covers/vr-applications.webp", en: "Virtual reality applications: a man in a VR headset facing screens of a car, a tower and a classroom", ar: "تطبيقات الواقع الافتراضي: رجل بنظارة واقع افتراضي أمام شاشات لسيارة وبرج وفصل دراسي" },
  "/vr-real-estate/virtual-reality-in-real-estate": { src: "/blog/covers/vr-in-real-estate.webp", en: "Virtual reality in real estate: a furnished apartment living room as seen on a virtual tour", ar: "الواقع الافتراضي في العقارات: غرفة معيشة في شقة مفروشة كما تظهر في جولة افتراضية" },
};

/**
 * The closing banner of an article, by blog category. A category with more than one picture shows
 * one of them per article, always the same one for a given article (see `ArticleCta`).
 */
export const CTA_IMAGES = {
  general: [
    { src: "/blog/cta/cta-interior-living-room.webp", en: "Interior design visualization: an open-plan living and dining room with floor-to-ceiling windows at sunset", ar: "تصور للتصميم الداخلي: غرفة معيشة وطعام مفتوحة بنوافذ ممتدة من الأرض إلى السقف عند الغروب" },
  ],
  architecture: [
    { src: "/blog/cta/cta-limestone-apartments.webp", en: "Architectural design: a limestone apartment building with curved, planted balconies at sunset", ar: "التصميم المعماري: مبنى سكني من الحجر الجيري بشرفات منحنية مزروعة عند الغروب" },
    { src: "/blog/cta/cta-sculptural-residence.webp", en: "Architectural design: a sculptural limestone residence with rounded terraces and olive trees at sunset", ar: "التصميم المعماري: مبنى سكني منحوت من الحجر الجيري بشرفات دائرية وأشجار زيتون عند الغروب" },
  ],
  "3d-visualization": [
    { src: "/blog/cta/cta-villas-aerial.webp", en: "3D rendering services: aerial view of villas around a landscaped park and lake at sunset", ar: "خدمات الرندر ثلاثي الأبعاد: منظر جوي لفلل حول حديقة وبحيرة عند الغروب" },
  ],
  "vr-real-estate": [
    { src: "/blog/cta/cta-vr-walkthrough.webp", en: "Virtual reality property tour: a man in a VR headset walking through a furnished apartment at sunset, beside a wireframe of the room", ar: "جولة عقارية بالواقع الافتراضي: رجل بنظارة واقع افتراضي يتجول في شقة مفروشة عند الغروب بجانب نموذج شبكي للغرفة" },
  ],
  "real-estate-tech": [
    { src: "/blog/cta/cta-courtyard-pool.webp", en: "Off-plan property marketing: a resort-style pool with loungers beside an apartment building at sunset", ar: "تسويق العقارات على المخطط: مسبح بأسلوب المنتجعات مع كراسي استلقاء بجوار مبنى سكني عند الغروب" },
    { src: "/blog/cta/cta-palm-pool.webp", en: "Off-plan property marketing: a palm-lined pool and clubhouse lounge at sunset", ar: "تسويق العقارات على المخطط: مسبح تحيط به أشجار النخيل وصالة النادي عند الغروب" },
  ],
} satisfies Record<string, ArticleImage[]>;
