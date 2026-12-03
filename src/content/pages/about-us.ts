import type { Locale } from "@/i18n/config";

type Row = [string, string];

type AboutCopy = {
  title: string;
  description: string;
  keywords: string[];
  breadcrumbHome: string;
  breadcrumbName: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroAriaLabel: string;
  aboutEyebrow: string;
  aboutHeading1: string;
  aboutHeading2: string;
  aboutBody: string;
  missionHeading: string;
  missionBody: string;
  visionHeading: string;
  visionBody: string;
  founderFirst: string;
  founderLast: string;
  founderQuote: string;
  founderBio: string;
  founderCta: string;
  founderAlt: string;
  founderEyebrow: string;
  teamEyebrow: string;
  teamHeading1: string;
  teamHeading2: string;
  teamBody: string;
  /** A one-sentence version of teamBody for tight headings (keeps the 3D rendering specialists link). */
  teamBodyShort: string;
  teamRows: Row[];
  exploreStudio: string;
  approachEyebrow: string;
  approachHeading1: string;
  approachHeading2: string;
  approachBody: string;
  /** Labels at the two ends of the grey-model-to-render slider under "How we design". */
  approachSlider: [string, string];
  recognitionHeading1: string;
  recognitionHeading2: string;
  awardsHeading: string;
  awards: string[];
  participationsHeading: string;
  participations: string[];
  timelineEyebrow: string;
  timelineHeading1: string;
  timelineHeading2: string;
  timeline: Row[];
  testimonialsEyebrow: string;
  testimonialsHeading: string;
  testimonials: Row[];
  openQuote: string;
  closeQuote: string;
  whatWeDoEyebrow: string;
  whatWeDoHeading1: string;
  whatWeDoHeading2: string;
  /** The title may carry `[words](/path)` links to the service pages. Body, team, market and FAQ text may too. */
  services: Row[];
  allServices: string;
  seeProjects: string;
  /** "Where we work": one line per market, linking its region page (key in src/lib/regions.ts). */
  whereEyebrow: string;
  whereHeading1: string;
  whereHeading2: string;
  whereBody: string;
  where: { region: string; label: string; body: string }[];
  /** Visible FAQs, also written to FAQPage JSON-LD (sheet D9: "Frequently asked questions about our studio"). */
  faqEyebrow: string;
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  /** The closing block of this page (ContactCta). */
  cta: { eyebrow: string; heading1: string; heading2: string; body: string };
};

export const aboutContent: Record<Locale, AboutCopy> = {
  en: {
    // Sheets D8/D9 (brand corrected to "Mimar Studios"), owner-approved 17 Nov 2026. Was the old
    // WordPress "Life at Mimar - About Us" (SEO_MIGRATION.md point 34).
    title: "About Mimar Studios | Our Vision & Architectural Team",
    description: "Discover Mimar Studios, our creative design philosophy, and our expert team delivering photorealistic architectural rendering and 3D visualization.",
    // Sheet D1: primary "about mimar studios", secondary the studio's markets.
    keywords: ["about mimar studios", "mimar studios islamabad", "mimar studios uae", "mimar studios saudi arabia", "mimar studios usa"],
    breadcrumbHome: "Home",
    breadcrumbName: "About",
    heroEyebrow: "Architecture and 3D visualization since 2019",
    heroTitle: "About Mimar Studios",
    heroSubtitle: "Mimar Studios is an architectural visualization studio that helps developers and architects see and sell a building before it is built.",
    heroAriaLabel: "Mimar Studios architectural rendering and 3D visualization portfolio",
    aboutEyebrow: "/ Our story",
    aboutHeading1: "Our story.",
    aboutHeading2: "From Islamabad, since 2019.",
    aboutBody: "Mimar Studios started in summer 2019 at the National Incubation Center in Islamabad. Today the studio designs and visualizes [residential, hospitality, corporate and public projects](/projects) for clients in Pakistan, the UAE, Saudi Arabia, Oman, Nigeria and the United States.",
    founderEyebrow: "/ Our founder",
    missionHeading: "Mission",
    missionBody: "Make unbuilt ideas clear and actionable, helping clients understand, refine, and confidently move their projects forward.",
    visionHeading: "Vision",
    visionBody: "Bring architects, visualizers, and designers together under one roof to carry every project from concept to experience.",
    founderFirst: "Naqi",
    founderLast: "Ejaz",
    founderQuote: "“We did not start a rendering shop. We started a studio that makes buildings understandable before they exist.”",
    founderBio: "Architect by training, technologist by necessity - he built the studio around one idea: a client should be able to walk a building, switch its finishes and watch its lights answer, long before the first pour.",
    founderCta: "Speak with the founder",
    founderAlt: "Naqi Ejaz, founder of Mimar Studios",
    teamEyebrow: "/ Our team",
    teamHeading1: "Our team.",
    teamHeading2: "Many skills, one studio.",
    teamBody: "The multidisciplinary design team at Mimar Studios brings architects, [3D rendering specialists](/services/3d-visualization), animators, interactive developers, brand designers and marketers into one architectural visualization studio. The same people carry a project from first drawings to launch material, so design, renders, tours and marketing stay consistent.",
    teamBodyShort: "Architects, [3D rendering specialists](/services/3d-visualization), animators, developers and brand designers working as one studio.",
    teamRows: [
      ["Architects", "Design buildings and interiors, from concept through construction documentation."],
      ["3D artists and animators", "Turn drawings into photorealistic renders, aerial views and [cinematic walkthroughs](/services/3d-visualization/cinematics)."],
      ["Interactive developers", "Build [VR 360 tours](/services/interactive-services/vr-360-tours), [web tours](/services/interactive-services/web-tours), [property explorers](/services/interactive-services/property-explorer) and screens for sales offices."],
      ["Brand and marketing", "Give projects their identity, website and launch campaigns."],
    ],
    exploreStudio: "Explore the studio",
    approachEyebrow: "/ Our approach",
    approachHeading1: "How we design.",
    approachHeading2: "Light and material first.",
    approachBody: "A good image shows light as it will fall, materials as they will be built and rooms as people will move through them. The studio treats every view as a design decision, because developers and buyers make real decisions from it.",
    approachSlider: ["Grey model", "Final render"],
    recognitionHeading1: "Awards.",
    recognitionHeading2: "Expos and conferences.",
    awardsHeading: "/ Awards",
    awards: [
      "National Winner in Pakistan - Uber Pitch, Karachi",
      "Qualified & represented Pakistan at 4YFN, Barcelona",
      "Runner-up, Top 100 Entrepreneurship World Cup, Riyadh",
      "Winner of the ISF Award by HEC, Islamabad",
      "Runner-up, Pakistan Startup Cup, Islamabad",
    ],
    participationsHeading: "/ Participations",
    participations: [
      "IPS Dubai 2026 - Dubai, UAE",
      "LEAP Expo 2026 - Riyadh, KSA",
      "Big 5 Construct Saudi 2026 - Riyadh, KSA",
      "GDC Festival of Gaming 2026 - San Francisco, USA",
      "AI for HER, INDUS AI Week 2026 - Islamabad, Pakistan",
      "LEAP Expo 2025 - Riyadh, KSA (shortlisted for the Rocket Fuel pitch)",
      "Big 5 Construct Saudi 2025 - Riyadh, KSA",
      "IDEAS 2024 - Karachi, Pakistan",
      "OIC Youth Scientific Congress 2022 - Kazan, Russia",
      "LEAP Expo 2022 - Riyadh, KSA",
      "Expo 2020 - Dubai, UAE",
      "Future of Construction Expo 2022 - Jeddah, KSA",
      "Proptech Convention 2022 - Karachi, Pakistan",
    ],
    timelineEyebrow: "/ Timeline",
    timelineHeading1: "Our journey.",
    timelineHeading2: "How it started.",
    timeline: [
      ["Summer 2019", "Founded at the National Incubation Center (NIC), Islamabad"],
      ["Fall 2020", "First corporate office at National Science & Technology Park"],
      ["Spring 2021", "Team exceeded 10 people"],
      ["2021", "Welcomed team members from Turkey, Egypt & Tunisia"],
      ["Spring 2022", "Team exceeded 20 people"],
      ["2022", "Welcomed team members from Egypt & China"],
      ["2022", "Began exploring artificial intelligence and its applications"],
      ["2023", "Team exceeded 30 people"],
      ["Late 2023", "Expanded the office to fit the growing team"],
      ["2024", "Established the Defence Technology division"],
      ["2024", "Started developing Auto-Archi, an AI-powered architecture product"],
      ["2025", "Shortlisted for the Rocket Fuel pitch at LEAP Expo, Riyadh"],
      ["2026", "Took part in IPS Dubai, GDC Festival of Gaming in San Francisco, and LEAP Expo and Big 5 Construct Saudi in Riyadh"],
    ],
    testimonialsEyebrow: "/ Testimonials",
    testimonialsHeading: "What clients say.",
    testimonials: [
      ["Working with Mimar has been a smooth ride. My team has hardly faced any problems from their end as they keep a positive and professional attitude throughout the project.", "Ali Raza - Pakistan"],
      ["Their futuristic 3D technology really helped our team and boosted our sales to a great extent. The overall experience was wonderful.", "Umar Farooq - Pakistan"],
      ["Reasonable rates, clear communication, and top-quality VR services. They have the best talent for each service they offer.", "David Chen - USA"],
      ["The quality of the 3D renderings they delivered, and their ability to implement feedback is admirable. They take care of everything from top to bottom.", "Mohammed Al Hashmi - UAE"],
    ],
    openQuote: "“",
    closeQuote: "”",
    whatWeDoEyebrow: "/ What we do",
    whatWeDoHeading1: "What we do.",
    whatWeDoHeading2: "Design, visualize, experience.",
    services: [
      ["[Architectural design](/services/architectural-design)", "Interior and exterior design, from concept and master planning to construction documentation."],
      ["[3D visualization](/services/3d-visualization)", "Photorealistic renders, aerial views and cinematic architectural walkthroughs."],
      ["[Interactive experiences](/services/interactive-services)", "VR 360 tours, web tours, property explorers, dual screen navigators and virtual smart homes."],
      ["[Branding](/services/branding)", "Project identities and brand systems for real estate."],
      ["[Marketing](/services/marketing)", "Websites, digital marketing and launch campaigns."],
    ],
    allServices: "All services",
    seeProjects: "See our projects",
    whereEyebrow: "/ Our markets",
    whereHeading1: "Where we work.",
    whereHeading2: "From Islamabad and Jeddah.",
    whereBody: "Mimar Studios is an international architecture firm and visualization studio with offices in Islamabad and Jeddah. Its work runs from master plan visualization in Pakistan to towers in Dubai and Riyadh.",
    where: [
      {
        region: "pakistan",
        label: "Pakistan",
        body: "Mimar Studios was founded in Islamabad in 2019. Its Pakistan work includes visualization of the [Faisal Hills](/projects/faisal-hills) and [Faisal Town II](/projects/faisal-town-ii) master plans in Islamabad, and of [HMR](/projects/hmr) in Karachi and [Lake City](/projects/lake-city) in Lahore.",
      },
      {
        region: "uae",
        label: "UAE",
        body: "Six developments in Dubai, among them [Karma Trinity](/projects/karma-trinity), [Aark Residences](/projects/aark-residences) and [Amer Al Ghurair](/projects/amer-al-ghurair).",
      },
      {
        region: "saudiArabia",
        label: "Saudi Arabia",
        body: "Mimar Studios works with developers in Riyadh and Jeddah; [NANA 222](/projects/nana-222) in Riyadh is one of its towers.",
      },
      {
        region: "usa",
        label: "USA",
        body: "Visualization for US developers, including [Nomi Downtown](/projects/nomi-downtown) in Miami and [The Garden Residences](/projects/the-garden-residences) interiors.",
      },
      {
        region: "middleEast",
        label: "Middle East",
        body: "Every project in the UAE, Saudi Arabia and Oman in one place, including [Amerat Park](/projects/amerat-park) in Muscat.",
      },
    ],
    faqEyebrow: "/ FAQ",
    faqHeading: "Questions about Mimar Studios",
    faqs: [
      {
        question: "What is Mimar Studios?",
        answer: "Mimar Studios is an architectural visualization studio and design practice founded in Islamabad in 2019. Its team works on [architectural design](/services/architectural-design), [3D visualization](/services/3d-visualization), [interactive experiences](/services/interactive-services), [branding](/services/branding) and [marketing](/services/marketing) for real estate projects.",
      },
      {
        question: "When and where was Mimar Studios founded?",
        answer: "Mimar Studios was founded in the summer of 2019 at the National Incubation Center (NIC) in Islamabad, Pakistan, and opened its first corporate office at the National Science & Technology Park in 2020.",
      },
      {
        question: "Who founded Mimar Studios?",
        answer: "Naqi Ejaz, an architect by training, founded Mimar Studios around one idea: a client should be able to walk a building, switch its finishes and see its lighting long before construction starts.",
      },
      {
        question: "Where does Mimar Studios work?",
        answer: "The studio works from offices in Islamabad and Jeddah and has delivered projects in Pakistan, the UAE, Saudi Arabia, Oman, Nigeria and the United States for developers, architects and real estate teams.",
      },
      {
        question: "Who works at Mimar Studios?",
        answer: "A multidisciplinary design team of architects, 3D artists, animators, interactive developers, brand designers and marketers. Meet them on the [studio page](/about-us/studio).",
      },
    ],
    cta: {
      eyebrow: "/ Partner with us",
      heading1: "Planning a development?",
      heading2: "Talk to the studio.",
      body: "Mimar Studios works with developers and architects on single launches and long-term partnerships. Send your drawings and a short brief, and an architect will reply within one working day.",
    },
  },
  ar: {
    title: "من نحن | رؤيتنا وفريق التصور المعماري في استوديوهات معمار",
    description: "تعرف على استوديوهات معمار، فلسفتنا الإبداعية، وفريقنا المتخصص في تقديم خدمات التصميم المعماري والرندر ثلاثي الأبعاد الواقعي للمشاريع العقارية.",
    // Sheet D1 (Arabic row), with the studio's Arabic name.
    keywords: ["عن استوديوهات معمار", "استوديوهات معمار إسلام آباد", "استوديوهات معمار الإمارات", "استوديوهات معمار السعودية"],
    breadcrumbHome: "الرئيسية",
    breadcrumbName: "من نحن",
    heroEyebrow: "عمارة وتصور ثلاثي الأبعاد منذ 2019",
    heroTitle: "عن استوديوهات معمار",
    heroSubtitle: "استوديوهات معمار، استوديو للتصور المعماري، تساعد المطورين والمعماريين على رؤية المبنى وتسويقه قبل بنائه.",
    heroAriaLabel: "معرض أعمال استوديوهات معمار للتصور المعماري ثلاثي الأبعاد",
    aboutEyebrow: "/ قصتنا",
    aboutHeading1: "قصتنا.",
    aboutHeading2: "من إسلام آباد منذ 2019.",
    aboutBody: "بدأت استوديوهات معمار في صيف 2019 من المركز الوطني للحاضنات في إسلام آباد. واليوم تصمّم وتقدّم التصور البصري ل[مشاريع سكنية وضيافية وتجارية وعامة](/projects) لعملاء في باكستان والإمارات والسعودية وعُمان ونيجيريا والولايات المتحدة.",
    founderEyebrow: "/ المؤسس",
    missionHeading: "الرسالة",
    missionBody: "نجعل الأفكار غير المُنجزة واضحة وقابلة للتنفيذ، لمساعدة العملاء على فهم مشاريعهم وتطويرها والمضي بها قدماً بثقة.",
    visionHeading: "الرؤية",
    visionBody: "نجمع المعماريين وفناني التصور البصري والمصممين تحت سقف واحد لننقل كل مشروع من الفكرة إلى التجربة الكاملة.",
    founderFirst: "نقي",
    founderLast: "إجاز",
    founderQuote: "«لم نبدأ متجراً للتصيير. بل أسّسنا استوديو يجعل المباني مفهومة قبل أن توجد.»",
    founderBio: "معماري بالتدريب، وتقني بحكم الضرورة - بنى الاستوديو حول فكرة واحدة: أن يتمكن العميل من التجول داخل المبنى، وتبديل تشطيباته، ومشاهدة إضاءته تستجيب، قبل صب أول قالب خرساني بوقت طويل.",
    founderCta: "تحدث مع المؤسس",
    founderAlt: "نقي إجاز، مؤسس استوديوهات معمار",
    teamEyebrow: "/ فريقنا",
    teamHeading1: "فريقنا.",
    teamHeading2: "مهارات متعددة، استوديو واحد.",
    teamBody: "يجمع فريق التصميم متعدد التخصصات في استوديوهات معمار المعماريين و[خبراء الرندر ثلاثي الأبعاد](/services/3d-visualization) ومحرّكي الرسوم ومطوري التجارب التفاعلية ومصممي الهوية والمسوّقين داخل استوديو واحد للتصور المعماري. ويرافق الفريق نفسه المشروع من المخططات الأولى حتى مواد الإطلاق، فتبقى التصاميم والمشاهد والجولات والتسويق متسقة.",
    teamBodyShort: "معماريون و[خبراء الرندر ثلاثي الأبعاد](/services/3d-visualization) ومحرّكو رسوم ومطورون ومصممو هوية يعملون كاستوديو واحد.",
    teamRows: [
      ["المعماريون", "يصمّمون المباني والمساحات الداخلية من الفكرة الأولى حتى مستندات التنفيذ."],
      ["فنانو الرندر والرسوم المتحركة", "يحوّلون المخططات إلى رندرات واقعية ومشاهد جوية و[جولات سينمائية](/services/3d-visualization/cinematics)."],
      ["مطورو التجارب التفاعلية", "يبنون [جولات الواقع الافتراضي](/services/interactive-services/vr-360-tours) و[الجولات عبر المتصفح](/services/interactive-services/web-tours) و[مستكشف العقارات](/services/interactive-services/property-explorer) وشاشات مكاتب المبيعات."],
      ["الهوية والتسويق", "يمنحون المشروع هويته وموقعه الإلكتروني وحملات إطلاقه."],
    ],
    exploreStudio: "استكشف الاستوديو",
    approachEyebrow: "/ منهجنا",
    approachHeading1: "منهجنا في التصميم.",
    approachHeading2: "الضوء والخامة أولاً.",
    approachBody: "الصورة الجيدة تُظهر الضوء كما سيسقط، والخامات كما ستُنفَّذ، والمساحات كما سيتنقل الناس فيها. وتتعامل استوديوهات معمار مع كل مشهد بوصفه قراراً تصميمياً، لأن المطورين والمشترين يبنون عليه قرارات حقيقية.",
    approachSlider: ["النموذج الرمادي", "الصورة النهائية"],
    recognitionHeading1: "الجوائز.",
    recognitionHeading2: "المعارض والمؤتمرات.",
    awardsHeading: "/ الجوائز",
    awards: [
      "الفائز الوطني في باكستان - مسابقة Uber Pitch، كراتشي",
      "تأهّل ومثّل باكستان في معرض 4YFN، برشلونة",
      "الوصيف في كأس العالم لأفضل 100 شركة ناشئة، الرياض",
      "الفائز بجائزة ISF من لجنة التعليم العالي (HEC)، إسلام آباد",
      "الوصيف في كأس الشركات الناشئة الباكستانية، إسلام آباد",
    ],
    participationsHeading: "/ المشاركات",
    participations: [
      "معرض IPS دبي 2026 - دبي، الإمارات العربية المتحدة",
      "معرض LEAP 2026 - الرياض، المملكة العربية السعودية",
      "معرض بيغ 5 كونستركت السعودية 2026 - الرياض، المملكة العربية السعودية",
      "مهرجان GDC للألعاب 2026 - سان فرانسيسكو، الولايات المتحدة الأمريكية",
      "AI for HER، أسبوع INDUS للذكاء الاصطناعي 2026 - إسلام آباد، باكستان",
      "معرض LEAP 2025 - الرياض، المملكة العربية السعودية (ضمن القائمة المختصرة لمسابقة Rocket Fuel)",
      "معرض بيغ 5 كونستركت السعودية 2025 - الرياض، المملكة العربية السعودية",
      "معرض IDEAS 2024 - كراتشي، باكستان",
      "مؤتمر منظمة التعاون الإسلامي العلمي للشباب 2022 - قازان، روسيا",
      "معرض LEAP 2022 - الرياض، المملكة العربية السعودية",
      "إكسبو 2020 - دبي، الإمارات العربية المتحدة",
      "معرض مستقبل البناء 2022 - جدة، المملكة العربية السعودية",
      "مؤتمر Proptech 2022 - كراتشي، باكستان",
    ],
    timelineEyebrow: "/ المسيرة الزمنية",
    timelineHeading1: "مسيرتنا.",
    timelineHeading2: "كيف بدأنا.",
    timeline: [
      ["صيف 2019", "التأسيس في المركز الوطني للحاضنات (NIC)، إسلام آباد"],
      ["خريف 2020", "افتتاح أول مكتب مؤسسي في المجمع الوطني للعلوم والتكنولوجيا"],
      ["ربيع 2021", "تجاوز عدد الفريق 10 أشخاص"],
      ["2021", "انضمام أعضاء فريق من تركيا ومصر وتونس"],
      ["ربيع 2022", "تجاوز عدد الفريق 20 شخصاً"],
      ["2022", "انضمام أعضاء فريق من مصر والصين"],
      ["2022", "بدء استكشاف الذكاء الاصطناعي وتطبيقاته"],
      ["2023", "تجاوز عدد الفريق 30 شخصاً"],
      ["أواخر 2023", "توسيع المكتب لاستيعاب نمو الفريق"],
      ["2024", "تأسيس قسم تقنيات الدفاع"],
      ["2024", "بدء تطوير Auto-Archi، منتج معماري مدعوم بالذكاء الاصطناعي"],
      ["2025", "إدراج الاستوديو ضمن القائمة المختصرة لمسابقة Rocket Fuel في معرض LEAP، الرياض"],
      ["2026", "المشاركة في معرض IPS دبي ومهرجان GDC للألعاب في سان فرانسيسكو ومعرضي LEAP وبيغ 5 كونستركت السعودية في الرياض"],
    ],
    testimonialsEyebrow: "/ آراء العملاء",
    testimonialsHeading: "ماذا يقول عملاؤنا.",
    testimonials: [
      ["كان التعامل مع معمار تجربة سلسة. لم يواجه فريقي أي مشاكل تُذكر من جانبهم، إذ حافظوا على موقف إيجابي ومهني طوال المشروع.", "Ali Raza - باكستان"],
      ["ساعدت تقنيتهم المستقبلية ثلاثية الأبعاد فريقنا بشكل كبير وعزّزت مبيعاتنا إلى حد كبير. كانت التجربة الإجمالية رائعة.", "Umar Farooq - باكستان"],
      ["أسعار معقولة، وتواصل واضح، وخدمات واقع افتراضي عالية الجودة. لديهم أفضل الكفاءات لكل خدمة يقدمونها.", "David Chen - الولايات المتحدة الأمريكية"],
      ["جودة المشاهد ثلاثية الأبعاد التي قدموها، وقدرتهم على تنفيذ الملاحظات أمر يستحق الإعجاب. يهتمون بكل التفاصيل من الألف إلى الياء.", "Mohammed Al Hashmi - الإمارات العربية المتحدة"],
    ],
    openQuote: "«",
    closeQuote: "»",
    whatWeDoEyebrow: "/ ماذا نقدّم",
    whatWeDoHeading1: "ماذا نقدّم.",
    whatWeDoHeading2: "تصميم وتصور وتجربة.",
    services: [
      ["[التصميم المعماري](/services/architectural-design)", "تصميم داخلي وخارجي من الفكرة والمخطط العام حتى مستندات التنفيذ."],
      ["[التصور ثلاثي الأبعاد](/services/3d-visualization)", "رندرات واقعية ومشاهد جوية وجولات معمارية سينمائية."],
      ["[التجارب التفاعلية](/services/interactive-services)", "جولات الواقع الافتراضي 360° والجولات عبر المتصفح ومستكشف العقارات وشاشات العرض المزدوجة والمنزل الذكي الافتراضي."],
      ["[الهوية التجارية](/services/branding)", "هويات المشاريع وأنظمتها البصرية للعقارات."],
      ["[التسويق](/services/marketing)", "المواقع الإلكترونية والتسويق الرقمي وحملات الإطلاق."],
    ],
    allServices: "جميع الخدمات",
    seeProjects: "شاهد مشاريعنا",
    whereEyebrow: "/ أسواقنا",
    whereHeading1: "أين نعمل.",
    whereHeading2: "من إسلام آباد وجدة.",
    whereBody: "استوديوهات معمار شركة عمارة وتصور دولية لها مكتبان في إسلام آباد وجدة، وتمتد أعمالها من التصور البصري للمخططات العامة في باكستان إلى الأبراج في دبي والرياض.",
    where: [
      {
        region: "pakistan",
        label: "باكستان",
        body: "تأسست استوديوهات معمار في إسلام آباد عام 2019. ومن أعمالها في باكستان التصور البصري للمخططين العامين ل[تلال فيصل](/projects/faisal-hills) و[فيصل تاون 2](/projects/faisal-town-ii) في إسلام آباد، ولمشروعي [إتش إم آر](/projects/hmr) في كراتشي و[ليك سيتي](/projects/lake-city) في لاهور.",
      },
      {
        region: "uae",
        label: "الإمارات",
        body: "ستة مشاريع في دبي، منها [كارما ترينيتي](/projects/karma-trinity) و[آرك ريزيدنسز](/projects/aark-residences) و[عامر الغرير](/projects/amer-al-ghurair).",
      },
      {
        region: "saudiArabia",
        label: "السعودية",
        body: "تعمل استوديوهات معمار مع المطورين في الرياض وجدة، ومن أبراجها [نانا 222](/projects/nana-222) في الرياض.",
      },
      {
        region: "usa",
        label: "الولايات المتحدة",
        body: "تصور بصري للمطورين في الولايات المتحدة، منه [نومي داون تاون](/projects/nomi-downtown) في ميامي والتصاميم الداخلية ل[مساكن الحديقة](/projects/the-garden-residences).",
      },
      {
        region: "middleEast",
        label: "الشرق الأوسط",
        body: "كل مشاريعنا في الإمارات والسعودية وعُمان في مكان واحد، ومنها [حديقة العامرات](/projects/amerat-park) في مسقط.",
      },
    ],
    faqEyebrow: "/ أسئلة شائعة",
    faqHeading: "أسئلة عن استوديوهات معمار",
    faqs: [
      {
        question: "ما هي استوديوهات معمار؟",
        answer: "استوديوهات معمار استوديو للتصور المعماري والتصميم، تأسست في إسلام آباد عام 2019. ويعمل فريقها على [التصميم المعماري](/services/architectural-design) و[التصور ثلاثي الأبعاد](/services/3d-visualization) و[التجارب التفاعلية](/services/interactive-services) و[الهوية التجارية](/services/branding) و[التسويق](/services/marketing) للمشاريع العقارية.",
      },
      {
        question: "متى وأين تأسست استوديوهات معمار؟",
        answer: "تأسست استوديوهات معمار في صيف 2019 في المركز الوطني للحاضنات (NIC) في إسلام آباد بباكستان، وافتتحت أول مكتب مؤسسي لها في المجمع الوطني للعلوم والتكنولوجيا عام 2020.",
      },
      {
        question: "من أسّس استوديوهات معمار؟",
        answer: "أسّسها نقي إجاز، وهو معماري بالتدريب، حول فكرة واحدة: أن يتمكن العميل من التجول داخل المبنى وتبديل تشطيباته ورؤية إضاءته قبل بدء البناء بوقت طويل.",
      },
      {
        question: "أين تعمل استوديوهات معمار؟",
        answer: "تعمل استوديوهات معمار من مكتبيها في إسلام آباد وجدة، وقد أنجزت مشاريع في باكستان والإمارات والسعودية وعُمان ونيجيريا والولايات المتحدة للمطورين والمعماريين وفرق العقارات.",
      },
      {
        question: "من يعمل في استوديوهات معمار؟",
        answer: "فريق تصميم متعدد التخصصات من المعماريين وفناني الرندر ومحرّكي الرسوم ومطوري التجارب التفاعلية ومصممي الهوية والمسوّقين. تعرّف عليهم في [صفحة الاستوديو](/about-us/studio).",
      },
    ],
    cta: {
      eyebrow: "/ كن شريكنا",
      heading1: "تخطط لمشروع تطويري؟",
      heading2: "تحدّث مع الاستوديو.",
      body: "تعمل استوديوهات معمار مع المطورين والمعماريين على إطلاق مشروع واحد أو في شراكات طويلة الأمد. أرسل مخططاتك وموجزاً مختصراً، وسيرد عليك أحد المعماريين خلال يوم عمل واحد.",
    },
  },
};
