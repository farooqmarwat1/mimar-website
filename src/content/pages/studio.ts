import type { Locale } from "@/i18n/config";

type StudioCopy = {
  title: string;
  description: string;
  home: string;
  aboutName: string;
  studioName: string;
  eyebrowAbout: string;
  eyebrowStudio: string;
  heroTag: string;
  heroTitle: string;
  heroBody: string;
  heroCta: string;
  /** Intro under the hero: who the studio is and where, from facts already on /about-us. */
  introEyebrow: string;
  introHeading1: string;
  introHeading2: string;
  introBody1: string;
  introBody2: string;
  introLinks: { label: string; href: string }[];
  introFacts: { label: string; value: string; detail: string }[];
  ceoName: string;
  ceoEyebrow: string;
  ceoHeading1: string;
  ceoHeading2: string;
  ceoQuote1: string;
  ceoQuote2: string;
  videoTitle: string;
  videoCaption: string;
  peopleEyebrow: string;
  peopleHeading1: string;
  peopleHeading2: string;
  peopleBody: string;
  disciplines: { number: string; title: string; detail: string }[];
  cultureEyebrow: string;
  cultureHeading1: string;
  cultureHeading2: string;
  cultureBody1: string;
  cultureBody2: string;
  /** Office and team photos for the two drifting strips (old site's careers page and the T: drive website assets, Dec 2026). */
  gallery: { src: string; alt: string }[];
  heroVideoLabel: string;
};

export const studioContent: Record<Locale, StudioCopy> = {
  en: {
    title: "Studio - mimAR",
    description: "award winning emerging company",
    home: "Home",
    aboutName: "About Us",
    studioName: "Studio",
    eyebrowAbout: "/ About Us",
    eyebrowStudio: " / Studio",
    heroTag: "Award winning emerging company",
    heroTitle: "Studio",
    heroBody: "The people and environment behind Mimar Studios. Meet the thinking, collaboration, and creative energy that shape our work.",
    heroCta: "Explore the studio",
    introEyebrow: "/ The studio",
    introHeading1: "An architecture and visualization studio ",
    introHeading2: "in Islamabad.",
    introBody1: "Mimar Studios was founded in 2019 at the National Incubation Center in Islamabad by architect Naqi Ejaz. Today the team works from the National Science & Technology Park (NSTP) at NUST, H-12, Islamabad.",
    introBody2: "Architects, 3D visualizers, developers and designers work side by side here on architectural design, 3D rendering, VR 360 tours and interactive real estate experiences for developers in Pakistan, the UAE, Saudi Arabia and the USA.",
    introLinks: [
      { label: "3D visualization", href: "/services/3d-visualization" },
      { label: "Architectural design", href: "/services/architectural-design" },
      { label: "Interactive services", href: "/services/interactive-services" },
      { label: "3D visualization in Pakistan", href: "/3d-visualization-services-pakistan" },
    ],
    introFacts: [
      { label: "Founded", value: "2019", detail: "National Incubation Center, Islamabad" },
      { label: "Founder", value: "Naqi Ejaz", detail: "Architect, founder and CEO" },
      { label: "Studio", value: "NSTP, NUST", detail: "H-12, Islamabad, Pakistan" },
      { label: "Team", value: "Multidisciplinary", detail: "Architects, visualizers, developers, designers" },
    ],
    ceoName: "Naqi Ejaz, Founder & CEO, Mimar Studios",
    ceoEyebrow: "/ 01 — CEO message",
    ceoHeading1: "A note from ",
    ceoHeading2: "our founder.",
    ceoQuote1: "“The constraint of being solo founder of a prop-tech bootstrapping startup in a tech reluctant construction industry is the challenging ingredient in itself that energizes me to take consequential risks!",
    ceoQuote2: "Our strength is our free minded talented youth. We risk ourselves into goals bigger than our capacity: then test ourselves beyond our limits, eventually being forced to go out of the box to achieve the goal. The failures we face, to us are the stepping stones!”",
    videoTitle: "MimAR — From An Architect to a Businessman",
    videoCaption: "The original studio film / NIC Islamabad",
    peopleEyebrow: "/ The people",
    peopleHeading1: "A multidisciplinary ",
    peopleHeading2: "studio.",
    peopleBody: "Design, visualization, technology, and communication come together in one studio. Every perspective helps move an idea from first sketch to a memorable experience.",
    disciplines: [
      { number: "02", title: "Our Team", detail: "A studio built around people with different skills and one shared purpose: making ideas possible." },
      { number: "03", title: "Marketing Team", detail: "The people who help projects find their voice, connect with audiences, and reach the market." },
      { number: "04", title: "Architects Team", detail: "Architects, visual artists, and technologists working together from first concept to final experience." },
      { number: "05", title: "Development Team", detail: "Developers turn visual ideas into interactive experiences, digital products, and tools people can explore." },
      { number: "06", title: "Creative Team", detail: "Designers and storytellers shape how every project looks, moves, and communicates." },
    ],
    cultureEyebrow: "/ 07 — Culture & environment",
    cultureHeading1: "Life at ",
    cultureHeading2: "Mimar.",
    cultureBody1: "At mimAR, it’s our amazing team that shapes our unique culture. We’re all about creating a workplace where everyone feels valued and supported.",
    cultureBody2: "We want our employees to grow both personally and professionally while connecting with each other. Our goal is to foster a supportive environment where our employees can thrive and contribute to our overarching mission.",
    heroVideoLabel: "Drone video of the Mimar Studios team on a winter trip",
    gallery: [
      { src: "/about/studio/mimar-studios-team-working-islamabad-office.webp", alt: "Mimar Studios team working together at their desks in the Islamabad office" },
      { src: "/about/studio/mimar-studios-team-group-photo-pakistan-flag.webp", alt: "Mimar Studios team group photo on a lawn with the Pakistan flag" },
      { src: "/about/studio/mimar-studios-team-hec-grant-islamabad-office.webp", alt: "Mimar Studios team in the Islamabad office with a Higher Education Commission grant cheque" },
      { src: "/about/studio/mimar-studios-vr-apartment-walkthrough-review.webp", alt: "Team member in a VR headset reviewing a 3D apartment walkthrough on a screen" },
      { src: "/about/studio/mimar-studios-team-award-trophies.webp", alt: "Mimar Studios team holding award trophies at a studio event" },
      { src: "/about/studio/mimar-studios-team-snow-trip.webp", alt: "Mimar Studios team having a snowball fight on a winter team trip" },
      { src: "/about/studio/mimar-studios-architects-design-review.webp", alt: "Three Mimar Studios colleagues reviewing design work on a laptop" },
      { src: "/about/studio/mimar-studios-team-expo-stand-guests.webp", alt: "Mimar Studios team with guests at the studio's exhibition stand" },
      { src: "/about/studio/mimar-studios-event-presentation.webp", alt: "Presentation at a Mimar Studios event in front of a screen" },
      { src: "/about/studio/mimar-studios-office-tour-visitors.webp", alt: "A Mimar Studios team member showing visitors around the open-plan office" },
      { src: "/about/studio/mimar-studios-team-new-year-celebration.webp", alt: "Mimar Studios team celebrating the new year with balloons and a cake" },
      { src: "/about/studio/mimar-studios-visitors-studio-lounge.webp", alt: "Visitors talking with a Mimar Studios team member in the studio lounge" },
    ],
  },
  ar: {
    title: "الاستوديو - معمار",
    description: "شركة ناشئة حائزة على جوائز",
    home: "الرئيسية",
    aboutName: "من نحن",
    studioName: "الاستوديو",
    eyebrowAbout: "/ من نحن",
    eyebrowStudio: " / الاستوديو",
    heroTag: "شركة ناشئة حائزة على جوائز",
    heroTitle: "الاستوديو",
    heroBody: "الأشخاص والبيئة التي تقف خلف استوديوهات معمار. تعرّف على التفكير والتعاون والطاقة الإبداعية التي تُشكّل أعمالنا.",
    heroCta: "استكشف الاستوديو",
    introEyebrow: "/ الاستوديو",
    introHeading1: "استوديو للعمارة والتصور البصري ",
    introHeading2: "في إسلام آباد.",
    introBody1: "تأسست استوديوهات معمار عام 2019 في المركز الوطني للاحتضان في إسلام آباد على يد المعماري نقي إجاز. ويعمل الفريق اليوم من المجمّع الوطني للعلوم والتكنولوجيا (NSTP) في جامعة NUST، قطاع H-12، إسلام آباد.",
    introBody2: "يعمل هنا معماريون وفنانو تصور ثلاثي الأبعاد ومطورون ومصممون جنباً إلى جنب في التصميم المعماري والرندر ثلاثي الأبعاد وجولات الواقع الافتراضي 360 والتجارب العقارية التفاعلية لمطورين في باكستان والإمارات والسعودية والولايات المتحدة.",
    introLinks: [
      { label: "التصور ثلاثي الأبعاد", href: "/services/3d-visualization" },
      { label: "التصميم المعماري", href: "/services/architectural-design" },
      { label: "الخدمات التفاعلية", href: "/services/interactive-services" },
      { label: "التصور ثلاثي الأبعاد في باكستان", href: "/3d-visualization-services-pakistan" },
    ],
    introFacts: [
      { label: "التأسيس", value: "2019", detail: "المركز الوطني للاحتضان، إسلام آباد" },
      { label: "المؤسس", value: "نقي إجاز", detail: "معماري، المؤسس والرئيس التنفيذي" },
      { label: "الاستوديو", value: "NSTP، NUST", detail: "H-12، إسلام آباد، باكستان" },
      { label: "الفريق", value: "متعدد التخصصات", detail: "معماريون وفنانو تصور ومطورون ومصممون" },
    ],
    ceoName: "نقي إجاز، المؤسس والرئيس التنفيذي لاستوديوهات معمار",
    ceoEyebrow: "/ 01 — رسالة الرئيس التنفيذي",
    ceoHeading1: "كلمة من ",
    ceoHeading2: "مؤسسنا.",
    ceoQuote1: "«إن كوني المؤسس الوحيد لشركة ناشئة ذاتية التمويل في مجال التقنية العقارية، ضمن قطاع إنشاءات متحفّظ تجاه التقنية، هو بحد ذاته العنصر الصعب الذي يمنحني الطاقة لخوض مخاطر مؤثرة!",
    ceoQuote2: "قوتنا في شبابنا الموهوب حرّ التفكير. نخاطر بأنفسنا نحو أهداف تفوق قدراتنا، ثم نختبر أنفسنا إلى ما بعد حدودنا، فنضطر في النهاية إلى التفكير خارج الصندوق لتحقيق الهدف. وما نواجهه من إخفاقات هو بالنسبة لنا درجات نصعد بها!»",
    videoTitle: "MimAR — From An Architect to a Businessman",
    videoCaption: "فيلم الاستوديو الأصلي / المركز الوطني للحاضنات، إسلام آباد",
    peopleEyebrow: "/ الفريق",
    peopleHeading1: "استوديو ",
    peopleHeading2: "متعدد التخصصات.",
    peopleBody: "يلتقي التصميم والتصور البصري والتقنية والتواصل في استوديو واحد. ويساهم كل منظور في نقل الفكرة من أول رسم تخطيطي إلى تجربة لا تُنسى.",
    disciplines: [
      { number: "02", title: "فريقنا", detail: "استوديو قائم على أشخاص بمهارات مختلفة وهدف واحد مشترك: جعل الأفكار ممكنة." },
      { number: "03", title: "فريق التسويق", detail: "الأشخاص الذين يساعدون المشاريع على إيجاد صوتها والتواصل مع جمهورها والوصول إلى السوق." },
      { number: "04", title: "فريق المعماريين", detail: "معماريون وفنانو تصور بصري وتقنيون يعملون معاً من الفكرة الأولى وحتى التجربة النهائية." },
      { number: "05", title: "فريق التطوير", detail: "يحوّل المطورون الأفكار البصرية إلى تجارب تفاعلية ومنتجات رقمية وأدوات يمكن للناس استكشافها." },
      { number: "06", title: "الفريق الإبداعي", detail: "يُشكّل المصممون وصنّاع القصص مظهر كل مشروع وحركته وطريقة تواصله." },
    ],
    cultureEyebrow: "/ 07 — الثقافة وبيئة العمل",
    cultureHeading1: "الحياة في ",
    cultureHeading2: "معمار.",
    cultureBody1: "في معمار، فريقنا المذهل هو من يصنع ثقافتنا الفريدة. نحرص على بناء مكان عمل يشعر فيه الجميع بالتقدير والدعم.",
    cultureBody2: "نريد لموظفينا أن ينموا شخصياً ومهنياً وأن يتواصلوا مع بعضهم. هدفنا تعزيز بيئة داعمة يزدهر فيها موظفونا ويساهمون في رسالتنا الكبرى.",
    heroVideoLabel: "فيديو بطائرة مسيّرة لفريق استوديوهات معمار في رحلة شتوية",
    gallery: [
      { src: "/about/studio/mimar-studios-team-working-islamabad-office.webp", alt: "فريق استوديوهات معمار يعمل معاً على مكاتبهم في مكتب إسلام آباد" },
      { src: "/about/studio/mimar-studios-team-group-photo-pakistan-flag.webp", alt: "صورة جماعية لفريق استوديوهات معمار على العشب مع علم باكستان" },
      { src: "/about/studio/mimar-studios-team-hec-grant-islamabad-office.webp", alt: "فريق استوديوهات معمار في مكتب إسلام آباد مع شيك منحة من لجنة التعليم العالي" },
      { src: "/about/studio/mimar-studios-vr-apartment-walkthrough-review.webp", alt: "أحد أعضاء الفريق يرتدي نظارة واقع افتراضي ويراجع جولة ثلاثية الأبعاد داخل شقة على الشاشة" },
      { src: "/about/studio/mimar-studios-team-award-trophies.webp", alt: "فريق استوديوهات معمار يحمل جوائز في فعالية بالاستوديو" },
      { src: "/about/studio/mimar-studios-team-snow-trip.webp", alt: "فريق استوديوهات معمار في معركة كرات ثلج خلال رحلة شتوية للفريق" },
      { src: "/about/studio/mimar-studios-architects-design-review.webp", alt: "ثلاثة زملاء في استوديوهات معمار يراجعون أعمال التصميم على حاسوب محمول" },
      { src: "/about/studio/mimar-studios-team-expo-stand-guests.webp", alt: "فريق استوديوهات معمار مع الضيوف في جناح الاستوديو بالمعرض" },
      { src: "/about/studio/mimar-studios-event-presentation.webp", alt: "عرض تقديمي في فعالية لاستوديوهات معمار أمام شاشة" },
      { src: "/about/studio/mimar-studios-office-tour-visitors.webp", alt: "أحد أعضاء فريق استوديوهات معمار يرافق الزوار في جولة داخل المكتب المفتوح" },
      { src: "/about/studio/mimar-studios-team-new-year-celebration.webp", alt: "فريق استوديوهات معمار يحتفل بالعام الجديد بالبالونات والكعكة" },
      { src: "/about/studio/mimar-studios-visitors-studio-lounge.webp", alt: "زوار يتحدثون مع أحد أعضاء فريق استوديوهات معمار في صالة الاستوديو" },
    ],
  },
};
