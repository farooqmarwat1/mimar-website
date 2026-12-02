import type { Locale } from "@/i18n/config";

type Experience = {
  id: "game" | "office" | "meeting";
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  videoName: string;
  videoDescription: string;
  videoAlt: string;
};

type FoodpandaCopy = {
  title: string;
  description: string;
  keywords: string[];
  home: string;
  breadcrumbInteractive: string;
  breadcrumbName: string;
  eyebrow: string;
  h1: string;
  heroBody: string;
  heroCta: string;
  heroVideoLabel: string;
  introEyebrow: string;
  introHeading: string;
  introAccent: string;
  introBody: string;
  watchLabel: string;
  experiences: Experience[];
  whyEyebrow: string;
  whyPre: string;
  whyAccent: string;
  reasons: { title: string; description: string }[];
  relatedEyebrow: string;
  relatedPre: string;
  relatedAccent: string;
  related: { title: string; description: string; href: string }[];
  faqEyebrow: string;
  faqHeading: string;
  faqs: { question: string; answer: string }[];
};

/**
 * Content of /tours/pandamart (the old WordPress URL, Unity WebGL player page) and /ar/tours/pandamart.
 * /tours/foodpanda 301s here. Wording is written from what the footage shows: do not add client
 * results, player numbers or dates that the videos do not support.
 */
export const foodpandaTourContent: Record<Locale, FoodpandaCopy> = {
  en: {
    title: "Pandamart Game & Foodpanda Virtual Tour | Mimar Studios",
    description:
      "Watch the Pandamart rider game, a Foodpanda virtual office tour and a multiplayer VR meeting space, built in Unity by Mimar Studios.",
    keywords: [
      "pandamart game",
      "panda mart game",
      "foodpanda virtual tour",
      "foodpanda virtual office tour",
      "unity webgl game",
      "branded game development",
      "VR meeting space",
    ],
    home: "Home",
    breadcrumbInteractive: "Interactive Services",
    breadcrumbName: "Pandamart Game & Foodpanda Virtual Tour",
    eyebrow: "/ Tours / Foodpanda",
    h1: "Pandamart Game & Foodpanda Virtual Tour",
    heroBody:
      "Three interactive experiences Mimar Studios built for Foodpanda: a Unity rider game set in a stylised city, a 360° virtual tour of the office, and a multiplayer VR meeting room.",
    heroCta: "Watch the experiences",
    heroVideoLabel: "Gameplay of the Pandamart rider game, a Foodpanda courier running through a stylised city",
    introEyebrow: "/ The work",
    introHeading: "A brand you can ",
    introAccent: "play, walk and meet in.",
    introBody:
      "Foodpanda's pink and panda sit at the centre of every scene. The game puts a courier on the street, the virtual tour walks you through the office, and the VR room lets a team sit around one table without being in the same place.",
    watchLabel: "Watch",
    experiences: [
      {
        id: "game",
        eyebrow: "01 / Game",
        title: "Pandamart rider game",
        description:
          "A third-person delivery game built in Unity. A courier carrying a pink Foodpanda box runs through a stylised white and blue city, past mimAR and Foodpanda billboards, fountains and fire hazards, with a five-heart life bar on screen. It was first published as a Unity WebGL build that ran in the browser, so players had nothing to install.",
        points: [
          "Third-person courier character that runs, jumps and climbs",
          "Stylised city with Foodpanda and mimAR billboards",
          "Hazard markers and a five-heart health bar",
          "Built in Unity for the browser (WebGL)",
        ],
        videoName: "Pandamart rider game gameplay",
        videoDescription:
          "Gameplay of the Pandamart rider game made in Unity by Mimar Studios: a Foodpanda courier runs through a stylised city past Foodpanda and mimAR billboards.",
        videoAlt: "Pandamart rider game: a Foodpanda courier running through a stylised city",
      },
      {
        id: "office",
        eyebrow: "02 / Virtual tour",
        title: "Foodpanda virtual office tour",
        description:
          "A 360° walk-through of the Foodpanda office. A presenter opens the tour in the entrance lobby, then labelled arrows lead through the open workspace and the coffee corner, so anyone can get to know the space before they visit.",
        points: [
          "Presenter-led start at the entrance lobby",
          "Labelled hotspots: entrance lobby, open workspace, coffee corner",
          "Real photography of the finished office, branded in Foodpanda pink",
          "Works as a link on a phone or a desktop",
        ],
        videoName: "Foodpanda virtual office tour",
        videoDescription:
          "A 360° virtual tour of the Foodpanda office by Mimar Studios, with a presenter in the entrance lobby and hotspots to the open workspace and the coffee corner.",
        videoAlt: "Foodpanda virtual office tour: the entrance lobby with a presenter and a hotspot arrow",
      },
      {
        id: "meeting",
        eyebrow: "03 / Virtual reality",
        title: "Foodpanda VR meeting space",
        description:
          "A multiplayer virtual reality room. Avatars in Foodpanda pink gather around a long conference table with a wall screen, using hand tracking to point and interact, and can move on to a second office space.",
        points: [
          "Multiplayer avatars in a shared room",
          "Hand tracking for pointing and interaction",
          "Wall screen for presenting",
          "Two spaces: a conference room and an open office",
        ],
        videoName: "Foodpanda VR meeting space",
        videoDescription:
          "A multiplayer VR meeting space built by Mimar Studios for Foodpanda, with avatars around a conference table, hand tracking and a presentation screen.",
        videoAlt: "Foodpanda VR meeting space: avatars around a conference table",
      },
    ],
    whyEyebrow: "/ Why it works",
    whyPre: "One brand, ",
    whyAccent: "three ways in.",
    reasons: [
      {
        title: "The brand is inside the experience",
        description: "Logos, colours and characters are part of the street, the office and the room, not a banner beside them.",
      },
      {
        title: "One real-time engine",
        description: "Unity runs the game, the VR room and the interaction logic, so one team carries the work from concept to build.",
      },
      {
        title: "Made for a different audience each time",
        description: "A game for customers, a tour for visitors and new joiners, a VR room for teams that work apart.",
      },
      {
        title: "The same team as our renders and tours",
        description: "The 3D environments come from the same studio that produces our visualisation, VR 360 and web tours.",
      },
    ],
    relatedEyebrow: "/ Keep exploring",
    relatedPre: "More ",
    relatedAccent: "interactive work.",
    related: [
      {
        title: "Web Tours",
        description: "Link-based 3D tours with hotspots that open on a phone with nothing to install.",
        href: "/services/interactive-services/web-tours",
      },
      {
        title: "VR 360 Tours",
        description: "Immersive walk-throughs for headsets and the browser, including our live HMR tours.",
        href: "/services/interactive-services/vr-360-tours",
      },
      {
        title: "XR Digital Services",
        description: "Augmented and virtual reality, game development and apps from one team.",
        href: "/meta",
      },
      {
        title: "Projects",
        description: "Residential, hospitality, corporate and public work delivered in 14+ countries.",
        href: "/projects",
      },
    ],
    faqEyebrow: "/ Questions",
    faqHeading: "About the Foodpanda experiences",
    faqs: [
      {
        question: "What was the Pandamart game?",
        answer:
          "It was a third-person rider game made by Mimar Studios in Unity for Foodpanda. A courier with a pink Foodpanda box runs through a stylised city with Foodpanda and mimAR billboards. It was first published as a Unity WebGL build that ran in the browser.",
      },
      {
        question: "Can I play the Pandamart game?",
        answer:
          "This page shows a recorded gameplay walkthrough. The playable browser build is not embedded here. If you want a playable game for your own brand, [talk to us](/contact).",
      },
      {
        question: "What is a virtual office tour?",
        answer:
          "A virtual office tour is a 360° walk-through of a real workplace that opens from a link. Hotspots lead from one space to the next, so visitors and new joiners can see the office before they arrive. See our [web tours](/services/interactive-services/web-tours) and [VR 360 tours](/services/interactive-services/vr-360-tours).",
      },
      {
        question: "Does Mimar Studios build branded games and VR experiences?",
        answer:
          "Yes. Mimar Studios develops games, multiplayer VR spaces, augmented reality and 360° tours, alongside architectural visualisation. See [XR Digital Services](/meta) for the full list.",
      },
    ],
  },
  ar: {
    title: "لعبة باندا مارت وجولة فود باندا الافتراضية | استوديوهات معمار",
    description:
      "شاهد لعبة التوصيل باندا مارت، وجولة افتراضية في مكاتب فود باندا، وغرفة اجتماعات بالواقع الافتراضي متعددة اللاعبين، من تطوير استوديوهات معمار على Unity.",
    keywords: [
      "لعبة باندا مارت",
      "جولة فود باندا الافتراضية",
      "جولة افتراضية للمكاتب",
      "تطوير ألعاب على Unity",
      "غرفة اجتماعات بالواقع الافتراضي",
    ],
    home: "الرئيسية",
    breadcrumbInteractive: "الخدمات التفاعلية",
    breadcrumbName: "لعبة باندا مارت وجولة فود باندا الافتراضية",
    eyebrow: "/ الجولات / فود باندا",
    h1: "لعبة باندا مارت وجولة فود باندا الافتراضية",
    heroBody:
      "ثلاث تجارب تفاعلية صنعتها استوديوهات معمار لفود باندا: لعبة توصيل على Unity في مدينة مُبسَّطة، وجولة افتراضية 360° في المكتب، وغرفة اجتماعات بالواقع الافتراضي متعددة اللاعبين.",
    heroCta: "شاهد التجارب",
    heroVideoLabel: "مقطع من لعبة باندا مارت: مندوب توصيل من فود باندا يركض في مدينة مُبسَّطة",
    introEyebrow: "/ العمل",
    introHeading: "علامة تجارية يمكنك ",
    introAccent: "أن تلعب فيها وتتجول وتجتمع.",
    introBody:
      "اللون الوردي لفود باندا وشخصية الباندا في قلب كل مشهد. تضع اللعبة المندوب في الشارع، وتأخذك الجولة الافتراضية في أرجاء المكتب، وتتيح غرفة الواقع الافتراضي لفريق أن يجلس حول طاولة واحدة دون أن يكون في مكان واحد.",
    watchLabel: "شاهد",
    experiences: [
      {
        id: "game",
        eyebrow: "01 / لعبة",
        title: "لعبة باندا مارت للتوصيل",
        description:
          "لعبة توصيل بمنظور الشخص الثالث مبنية على Unity. يركض مندوب يحمل صندوق فود باندا الوردي في مدينة مُبسَّطة بالأبيض والأزرق، ويمر بلوحات معمار وفود باندا والنوافير ومناطق النار، وعلى الشاشة شريط حياة من خمسة قلوب. نُشرت أولاً كنسخة Unity WebGL تعمل في المتصفح، فلا يحتاج اللاعب إلى تثبيت أي شيء.",
        points: [
          "شخصية مندوب بمنظور الشخص الثالث تركض وتقفز وتتسلق",
          "مدينة مُبسَّطة بلوحات فود باندا ومعمار",
          "علامات مخاطر وشريط صحة من خمسة قلوب",
          "مبنية على Unity للمتصفح (WebGL)",
        ],
        videoName: "مقطع من لعبة باندا مارت للتوصيل",
        videoDescription:
          "مقطع من لعبة باندا مارت التي طورتها استوديوهات معمار على Unity: مندوب من فود باندا يركض في مدينة مُبسَّطة بين لوحات فود باندا ومعمار.",
        videoAlt: "لعبة باندا مارت: مندوب من فود باندا يركض في مدينة مُبسَّطة",
      },
      {
        id: "office",
        eyebrow: "02 / جولة افتراضية",
        title: "الجولة الافتراضية في مكتب فود باندا",
        description:
          "جولة 360° في مكتب فود باندا. يفتتح مقدّم الجولة من ردهة الاستقبال، ثم تقود أسهم مسمّاة عبر مساحة العمل المفتوحة وركن القهوة، ليتعرف أي شخص على المكان قبل زيارته.",
        points: [
          "بداية بقيادة مقدّم من ردهة الاستقبال",
          "نقاط تفاعل مسمّاة: ردهة الاستقبال، مساحة العمل، ركن القهوة",
          "تصوير حقيقي للمكتب بعد تنفيذه بهوية فود باندا الوردية",
          "تعمل برابط على الهاتف أو الحاسوب",
        ],
        videoName: "الجولة الافتراضية في مكتب فود باندا",
        videoDescription:
          "جولة افتراضية 360° في مكتب فود باندا من استوديوهات معمار، يقدّمها مقدّم من ردهة الاستقبال مع نقاط تنقل إلى مساحة العمل المفتوحة وركن القهوة.",
        videoAlt: "الجولة الافتراضية في مكتب فود باندا: ردهة الاستقبال مع مقدّم وسهم تنقل",
      },
      {
        id: "meeting",
        eyebrow: "03 / واقع افتراضي",
        title: "غرفة اجتماعات فود باندا بالواقع الافتراضي",
        description:
          "غرفة واقع افتراضي متعددة اللاعبين. تجتمع شخصيات بأزياء فود باندا الوردية حول طاولة اجتماعات طويلة مع شاشة عرض على الجدار، وتستخدم تتبّع اليد للإشارة والتفاعل، ويمكنها الانتقال إلى مساحة مكتبية ثانية.",
        points: [
          "شخصيات متعددة اللاعبين في غرفة مشتركة",
          "تتبّع اليد للإشارة والتفاعل",
          "شاشة على الجدار للعرض",
          "مساحتان: غرفة اجتماعات ومكتب مفتوح",
        ],
        videoName: "غرفة اجتماعات فود باندا بالواقع الافتراضي",
        videoDescription:
          "مساحة اجتماعات بالواقع الافتراضي متعددة اللاعبين من تطوير استوديوهات معمار لفود باندا، فيها شخصيات حول طاولة اجتماعات وتتبّع لليد وشاشة عرض.",
        videoAlt: "غرفة اجتماعات فود باندا بالواقع الافتراضي: شخصيات حول طاولة اجتماعات",
      },
    ],
    whyEyebrow: "/ لماذا تنجح",
    whyPre: "علامة واحدة، ",
    whyAccent: "ثلاثة مداخل.",
    reasons: [
      {
        title: "العلامة داخل التجربة",
        description: "الشعارات والألوان والشخصيات جزء من الشارع والمكتب والغرفة، وليست إعلاناً بجانبها.",
      },
      {
        title: "محرك لحظي واحد",
        description: "يدير Unity اللعبة وغرفة الواقع الافتراضي ومنطق التفاعل، فيتولى فريق واحد العمل من الفكرة حتى البناء.",
      },
      {
        title: "لكل جمهور تجربته",
        description: "لعبة للعملاء، وجولة للزوار والموظفين الجدد، وغرفة واقع افتراضي للفرق التي تعمل عن بُعد.",
      },
      {
        title: "فريق واحد للتصوير والجولات",
        description: "تأتي البيئات ثلاثية الأبعاد من الاستوديو نفسه الذي ينتج التصور المعماري وجولات الواقع الافتراضي 360° والجولات على الويب.",
      },
    ],
    relatedEyebrow: "/ تابع الاستكشاف",
    relatedPre: "المزيد من ",
    relatedAccent: "الأعمال التفاعلية.",
    related: [
      {
        title: "الجولات على الويب",
        description: "جولات ثلاثية الأبعاد برابط ونقاط تفاعل تفتح على الهاتف دون تثبيت أي تطبيق.",
        href: "/services/interactive-services/web-tours",
      },
      {
        title: "جولات الواقع الافتراضي 360°",
        description: "جولات غامرة للنظارات والمتصفح، ومنها جولات إتش إم آر المباشرة.",
        href: "/services/interactive-services/vr-360-tours",
      },
      {
        title: "الخدمات الرقمية للواقع الممتد",
        description: "الواقع المعزز والافتراضي وتطوير الألعاب والتطبيقات من فريق واحد.",
        href: "/meta",
      },
      {
        title: "المشاريع",
        description: "أعمال سكنية وضيافية وتجارية وعامة نُفذت في أكثر من 14 دولة.",
        href: "/projects",
      },
    ],
    faqEyebrow: "/ أسئلة",
    faqHeading: "عن تجارب فود باندا",
    faqs: [
      {
        question: "ما هي لعبة باندا مارت؟",
        answer:
          "لعبة توصيل بمنظور الشخص الثالث صنعتها استوديوهات معمار على Unity لفود باندا. يركض مندوب يحمل صندوق فود باندا الوردي في مدينة مُبسَّطة فيها لوحات فود باندا ومعمار. نُشرت أولاً كنسخة Unity WebGL تعمل في المتصفح.",
      },
      {
        question: "هل يمكنني لعب باندا مارت؟",
        answer:
          "تعرض هذه الصفحة مقطعاً مسجلاً من اللعب، ولا تتضمن النسخة القابلة للعب في المتصفح. إن أردت لعبة قابلة للعب لعلامتك التجارية، [تواصل معنا](/contact).",
      },
      {
        question: "ما هي الجولة الافتراضية للمكتب؟",
        answer:
          "الجولة الافتراضية للمكتب هي جولة 360° في مكان عمل حقيقي تُفتح من رابط. تنقلك نقاط التفاعل من مساحة إلى أخرى ليرى الزوار والموظفون الجدد المكتب قبل وصولهم. اطلع على [الجولات على الويب](/services/interactive-services/web-tours) و[جولات الواقع الافتراضي 360°](/services/interactive-services/vr-360-tours).",
      },
      {
        question: "هل تطور استوديوهات معمار ألعاباً وتجارب واقع افتراضي لعلامات تجارية؟",
        answer:
          "نعم. تطور استوديوهات معمار الألعاب ومساحات الواقع الافتراضي متعددة اللاعبين والواقع المعزز والجولات 360°، إلى جانب التصور المعماري. راجع [الخدمات الرقمية للواقع الممتد](/meta) للقائمة الكاملة.",
      },
    ],
  },
};

/** The three videos. Files live in public/projects/foodpanda-pandamart; durations are the encoded lengths. */
export const foodpandaVideos = {
  game: { file: "pandamart-game-tour", duration: "PT45S", width: 1280, height: 720 },
  office: { file: "foodpanda-virtual-office-tour", duration: "PT29S", width: 720, height: 720 },
  meeting: { file: "foodpanda-vr-meeting-space", duration: "PT30S", width: 1280, height: 720 },
} as const;

/** Date the videos went on the page (VideoObject uploadDate). */
export const foodpandaUploadDate = "2026-12-02";
