import { architecturalSubServicePath } from "./architectural-sub-services";
import { brandingMarketingSubServicePath } from "./branding-marketing-sub-services";
import { threeDVisualizationSubServicePath } from "./three-d-visualization-sub-services";

export type ServiceDetail = {
  slug: string;
  title: string;
  /** Optional H1 when it should say more than `title` (the Arabic overlay sets it for every service; in English only Architectural Design does). */
  heading?: string;
  eyebrow: string;
  intro: string;
  hero: string;
  includedImage: string;
  heroType?: "image" | "video";
  outputs: string[];
  outputImages: string[];
  /** Optional link per output tile, by index, for outputs that have their own page. */
  outputLinks?: (string | undefined)[];
  processImage?: string;
  portfolio?: { title: string; category: string; url: string }[];
  featuredMedia?: Array<
    | { type: "video"; src: string; title: string; poster?: string }
    | { type: "youtube" | "drive"; src: string; title: string }
    | { type: "placeholder"; title: string; note: string }
  >;
  demoUrl?: string;
  /** Live 360 tours (static pages under public/tours) linked from the service page. */
  tours?: { project: string; title: string; href: string; image: string; /** A Next.js page with an /ar twin, not a static Pano2VR file: the link is localized. */ page?: boolean }[];
  showFacts?: boolean;
  showProcessImage?: boolean;
  showProjects?: boolean;
  facts?: [string, string][];
  process: [string, string][];
  included: string[];
  includedLabel?: string;
  /** Child services shown as cards in place of the outputs grid (hub pages). */
  subServices?: string[];
  projects: string[];
  faqs: [string, string][];
  next: string;
};

// Same nesting as the old WordPress site: these live under
// /services/interactive-services/{slug}, every other service at /services/{slug}.
export const interactiveServicesSlug = "interactive-services";
export const interactiveSubServiceSlugs = [
  "vr-360-tours",
  "web-tours",
  "dual-screen-navigator",
  "interactive-prints",
  "property-explorer",
  "smart-home",
];

export function servicePath(slug: string) {
  if (interactiveSubServiceSlugs.includes(slug)) return `/services/${interactiveServicesSlug}/${slug}`;
  // Cinematics moved under 3D Visualization to match the old site's nested URL.
  if (slug === "cinematics") return threeDVisualizationSubServicePath(slug);
  return `/services/${slug}`;
}

// HMR Pano2VR tours restored at their old mim.archi URLs (public/tours/hmr/{unit}).
const hmrTours = [
  ["one-bedroom", "One Bedroom Apartment"],
  ["two-bedroom", "Two Bedroom Apartment"],
  ["three-bedroom", "Three Bedroom Apartment"],
  ["four-bedroom", "Four Bedroom Apartment"],
  ["penthouse", "Penthouse"],
  ["townhouse", "Townhouse"],
].map(([unit, title]) => ({
  project: "HMR",
  title,
  href: `/tours/hmr/${unit}`,
  // The penthouse export's preview.jpg is a blank wall; its card uses a lounge view stitched from the tour tiles.
  image: unit === "penthouse" ? "/tours/hmr/penthouse/penthouse-lounge.jpg" : `/tours/hmr/${unit}/preview.jpg`,
}));

export const serviceDetails: Record<string, ServiceDetail> = {
  "architectural-design": {
    slug: "architectural-design", title: "Architectural Design", heading: "Architectural Design Services", eyebrow: "Service 01 / 05",
    intro: "Mimar Studios provides architectural design services for buildings, interiors and master plans, from the first sketch to construction documents a contractor can build from.",
    hero: "/services/architectural-design/hero.jpg",
    includedImage: "/services/architectural-design/architectural-design.jpg",
    outputs: ["Residential and commercial design", "Interior design", "Urban planning", "Smart Topography Survey"],
    outputImages: ["/services/architectural-design/architectural-design.jpg", "/services/architectural-design/interior-design.png", "/services/architectural-design/urban-planning.jpg", "/services/architectural-design/smart-topography.png"],
    outputLinks: [
      architecturalSubServicePath("architectural-design-services"),
      architecturalSubServicePath("interior-design-services"),
      architecturalSubServicePath("urban-planning"),
      architecturalSubServicePath("smart-topography-survey"),
    ],
    processImage: "/services/architectural-design/process.png",
    showFacts: false,
    facts: [["7+ years practising", "Studio"], ["120+ B2B clients", "Track record"], ["Residential to civic scale", "Typologies"], ["Concept to CD set", "Scope"]],
    process: [
      ["Project inception", "We agree the brief, study the site and its constraints, and set the goals for the building."],
      ["Schematic design", "Layout and mood board first, so the plan and the look are agreed early. Conceptual renders can be prepared with this first draft."],
      ["Design development", "Once the layout and mood board are approved, renders settle materials and light, and animation, walkthroughs and VR tours can follow."],
      ["Construction documents", "A drawing set with the details a contractor needs to price and build, with BIM when the project calls for it."],
    ],
    included: ["Interior layouts", "Facade design", "Landscape design", "Material specification", "Coordination drawings"],
    projects: ["nana-222", "dha-multan-highrise", "abuja"],
    faqs: [
      ["What do Mimar Studios’ architectural design services include?", "Architectural design services at Mimar Studios take a project from concept to construction documentation: the brief and site study, schematic design, design development and construction documents, with interior layouts, facade and landscape design, material specification and coordination drawings. BIM is also available."],
      ["What are the stages of architectural design?", "Project inception, schematic design with layout and mood board, design development and construction documents. Full renders and walkthroughs are prepared after the layout and look are agreed, before the construction drawings."],
      ["Do you design both interiors and exteriors?", "Yes. Full architectural design covers interior and exterior spaces as one coordinated package, and interior design is also available on its own."],
      ["Do you work at master plan scale?", "Yes. We design from a single residence to civic-scale master plans, with urban planning and a drone topography survey when the site needs them."],
      ["What do you need to start a design project?", "The site location and any survey or plot details, your brief, the spaces you need and your budget range. If you already have drawings, send them too."],
    ],
    next: "3d-visualization",
  },
  "3d-visualization": {
    slug: "3d-visualization", title: "3D Visualization", heading: "3D Visualization Services", eyebrow: "Service 02 / 05",
    intro: "Mimar Studios provides 3D visualization services: photorealistic interior and exterior renders, aerial views and cinematic walkthrough films, made from your drawings.",
    hero: "/services/3D_rendering.webp",
    includedImage: "/services/section-media/rendering-included.webp",
    // 3D Views (the first tile) covers both interior and exterior still renders.
    outputs: ["Interior and exterior renders", "Aerials and context", "Cinematics and animations"],
    outputImages: ["/services/3d-rendering/exterior.webp", "/services/3d-rendering/aerial.webp", "/services/3d-visualization/cinematics/hero.webp"],
    outputLinks: [threeDVisualizationSubServicePath("3d-views"), threeDVisualizationSubServicePath("aerials"), threeDVisualizationSubServicePath("cinematics")],
    processImage: "/services/3d-rendering/process.webp",
    // Switched off and kept: the general manager said turnaround, size, formats and revisions depend
    // on each client (10 Dec 2026), so no numbers are shown on the page. Do not turn on without asking.
    showFacts: false,
    facts: [["3 to 7 days per view", "Turnaround"], ["Up to 6000 px, 300 dpi", "Output"], ["Unlimited within scope", "Revisions"], ["JPG / TIFF / PNG", "Formats"]],
    process: [
      ["Brief and drawings", "You send floor plans, elevations or CAD files, the materials you have in mind and any reference images. We agree the views and the deadline."],
      ["3D model and greyscale views", "We build the 3D model and set up the cameras in grey, so the angles and the light are approved before detail is added."],
      ["Materials and lighting", "Materials, furniture, landscape and lighting go in, and you mark up a draft image with any changes."],
      ["Post-production and final files", "We finish the image in post-production and deliver high-resolution files for print and screen."],
    ],
    included: ["Interior stills", "Exterior stills", "Aerial views", "Day, dusk and night views"],
    projects: ["aark-residences", "divine-golf", "divine-residencia", "amer-al-ghurair", "nomi-downtown", "hmr", "lake-city", "faisal-hills", "faisal-town-ii"],
    faqs: [
      ["What do Mimar Studios’ 3D visualization services include?", "Our 3D visualization and 3D rendering services cover the full range of architectural visualization: photorealistic interior and exterior renders, aerial and context views, and cinematic walkthrough and fly-through films. VR 360 tours and interactive experiences are part of our interactive services."],
      ["What do you need to start?", "Floor plans and elevations or CAD files, a material direction and any reference images. Tell us which views you need and when."],
      ["How long does a 3D render take?", "It depends on the project: the number of views, how detailed each scene is and how quickly comments come back at each stage. We agree the timeline with you when we send the quote, and urgent deadlines can be discussed."],
      ["Do you charge per revision?", "Revisions within the agreed scope are included, and the scope is set with you in the quote. Comments are collected at the greyscale and draft stages, so most changes are made before the final image."],
      ["How much do 3D architectural rendering services cost?", "The price depends on the number of views, how detailed each scene is and the deadline. Films and aerials are priced separately. Send your drawings and the views you need and we will reply with a quote."],
    ],
    // Cinematics is now a real sub-page at /services/3d-visualization/cinematics
    // (src/lib/three-d-visualization-sub-services.ts), matching the old site's
    // nested URL - not a main-chain "next service" any more.
    next: "interactive-services",
  },
  "interactive-services": {
    // Content plan v2 (10 Dec 2026): same sections and design as Architectural Design and 3D Visualization; the
    // section headings, "Who it is for", the live tour cards and the call to action are in
    // src/content/pages/interactive-services.ts.
    slug: "interactive-services", title: "Interactive Services", heading: "Interactive 3D Services", eyebrow: "Service 03 / 05",
    intro: "Mimar Studios builds interactive 3D services for real estate: 360 virtual tours, VR walkthroughs and property explorers that let buyers move through a home before it is built.",
    hero: "/services/approved/vr-experiences.webp",
    includedImage: "/services/section-media/vr-included.webp",
    outputs: ["VR 360 Tours", "Web Tours", "Dual Screen Navigator", "Interactive Prints", "Property Explorer", "Virtual Smart Home"],
    outputImages: [],
    subServices: interactiveSubServiceSlugs,
    showFacts: false,
    processImage: "/services/approved/dual-screen.webp",
    process: [
      ["Brief and drawings", "You send floor plans, elevations or CAD files, the finishes and any renders you have, and tell us where buyers will see it: online, in the sales gallery, or both. We agree the rooms, views and features."],
      ["3D model and panoramas", "We build the 3D model, or start from the one made for your renders, and produce the 360° panoramas or the real-time scene."],
      ["Interaction and review", "Navigation, hotspots, floor plans, finish changes and unit details are added. You test a working version and mark any changes."],
      ["Launch and handover", "Web tours are hosted and embedded on your website. Headset and screen builds are installed in the sales gallery and your team is shown how to run them. Content can be updated after launch."],
    ],
    included: ["360° panoramas", "Hotspots and info cards", "Interactive floor plans", "Finish and material changes", "Hosting and website embed", "Sales-gallery setup"],
    // The page shows the studio's live tours instead (src/content/pages/interactive-services.ts).
    projects: [],
    faqs: [
      ["What do Mimar Studios’ interactive services include?", "Our interactive 3D services for real estate cover VR 360 tours, web tours that open in a browser, a dual screen navigator for sales galleries, interactive prints with augmented reality, a property explorer for choosing units, and a virtual smart home. Each is built from the project’s 3D model."],
      ["What is the difference between AR and VR?", "Augmented reality (AR) adds 3D content to what you already see: point a phone at one of our interactive prints and the building appears on the page. Virtual reality (VR) replaces what you see: with a headset, virtual reality real estate tours put the buyer inside the apartment at full scale."],
      ["Do your interactive services work on phones?", "Yes. Web tours and the property explorer open in the browser of a phone, tablet or computer with nothing to install, and interactive prints open with a phone. VR tours run on headsets."],
      ["What do you need to start?", "Floor plans and elevations or CAD files, the finishes, any renders you already have, and where the experience will be used: online, in a sales gallery, or both."],
      ["How much do interactive 3D services cost?", "The price depends on the number of units and rooms, the features (hotspots, finish changes, live availability) and whether screens or headsets are needed. Send your drawings and tell us how buyers will use it, and we will reply with a quote."],
    ],
    next: "branding",
  },
  "vr-360-tours": {
    slug: "vr-360-tours", title: "VR 360 Tours", eyebrow: "Interactive Services 01 / 06",
    intro: "One-to-one scale settles arguments a drawing cannot. Standing in the room is the fastest approval you will get.",
    hero: "/services/approved/vr-experiences.webp",
    includedImage: "/services/section-media/vr-included.webp",
    outputs: ["Headset builds", "360° stills", "Design review", "On-site kit"],
    outputImages: ["/projects/catalog/nomi-downtown/image-2.webp", "/projects/catalog/the-garden-residences/image-1.webp", "/projects/catalog/faisal-town-ii/image-1.webp", "/projects/catalog/karma-trinity/image-9.webp"],
    featuredMedia: [{ type: "youtube", src: "https://www.youtube.com/embed/FpS1b3TqV6k", title: "Virtual Model Apartments | VR 360° Walk-through" }],
    tours: hmrTours,
    showFacts: false,
    showProcessImage: false,
    process: [["Scope", "Rooms, routes and required interactions are agreed."], ["Build", "The real-time environment is optimized for immersive use."], ["Interactive review", "Material changes and custom interactions are configured and tested."], ["Handover", "The experience is installed and the team is trained."]],
    included: ["VR walk-throughs", "Interactive material changes", "Headset builds", "Sales-suite setup"],
    projects: ["karma-trinity", "the-garden-residences"],
    showProjects: false,
    faqs: [["Do we need to buy headsets?", "Headsets can be supplied or configured on demand, and we can also work with existing compatible hardware."], ["Is VR worth it for a small scheme?", "A focused set of key spaces can be more useful than a full building."], ["Can several people join at once?", "Multi-user review sessions are available where the brief needs them."],],
    next: "web-tours",
  },
  "web-tours": {
    slug: "web-tours", title: "Web Tours", eyebrow: "Interactive Services 02 / 06",
    intro: "A link is the lowest-friction sales tool. High-end 3D opens on a phone in three seconds and never needs installing.",
    hero: "/services/approved/web-360-updated.webp",
    includedImage: "/services/section-media/web360-included.webp",
    outputs: ["Linked panoramas", "Hotspots", "Finish switching", "Analytics"],
    outputImages: ["/projects/catalog/the-garden-residences/image-1.webp", "/projects/catalog/karma-trinity/image-7.webp", "/projects/catalog/abuja/image-4.webp", "/projects/catalog/faisal-town-ii/image-1.webp"],
    featuredMedia: [
      { type: "youtube", src: "https://www.youtube.com/embed/Q5_UBsqCKFE?start=2", title: "Web 360 experience" },
      { type: "youtube", src: "https://www.youtube.com/embed/xKdkrUyydYo", title: "Web 360 walkthrough" },
    ],
    demoUrl: "https://la-mirada.netlify.app/",
    showFacts: false,
    showProcessImage: false,
    process: [["Layout & 3D model", "The client provides the layout and references; we create the 3D model as the first step."], ["Render", "Panoramas are produced from the approved model."], ["Assemble", "Navigation, hotspots and interface styling are built into the experience."], ["Publish", "The tour is hosted and embedded with analytics."]],
    included: ["Linked 360 tours", "Hotspots & info cards", "Interactive material changes", "Sound changes"],
    tours: [{ project: "Foodpanda", title: "Pandamart Game & Virtual Tour", href: "/tours/pandamart", image: "/projects/foodpanda-pandamart/pandamart-game-tour-poster.jpg", page: true }],
    projects: ["the-garden-residences", "abuja"],
    showProjects: false,
    faqs: [["Can it be embedded in our CMS?", "Yes. It embeds like a video and works with common CMS platforms."], ["Does it work on older phones?", "It progressively adapts image quality to the device and connection."], ["Can we update it later?", "Yes. The experience can be updated after launch."],],
    next: "dual-screen-navigator",
  },
  "dual-screen-navigator": {
    slug: "dual-screen-navigator", title: "Dual Screen Navigator", eyebrow: "Interactive Services 03 / 06",
    intro: "The agent drives, the buyer watches. One interface for control, one for spectacle - never the same screen.",
    hero: "/services/approved/dual-screen.webp",
    includedImage: "/services/section-media/dual-included.webp",
    outputs: ["Agent console", "Client wall", "Live inventory", "Presentation mode"],
    outputImages: ["/projects/catalog/aark-residences/image-2.webp", "/projects/catalog/aark-residences/image-4.webp", "/projects/catalog/nomi-downtown/image-1.webp", "/projects/catalog/faisal-hills/image-1.webp"],
    featuredMedia: [{ type: "youtube", src: "https://www.youtube.com/embed/ZoKw9NMGW5U", title: "Dual Screen Navigator: Revolutionizing Pre-Sales through 3D Tours" }],
    showFacts: false,
    showProcessImage: false,
    process: [["Touch-screen setup", "The experience works on any compatible touch-panel device."], ["Prototype", "A clickable prototype is prepared for testing and approval."], ["Build", "The application, CMS and inventory sync are developed."], ["Install", "Hardware is calibrated and the team is trained."]],
    included: ["Client display app", "Content CMS", "On-site install"],
    projects: ["aark-residences", "faisal-town-ii"],
    showProjects: false,
    faqs: [["Do you supply the hardware?", "Hardware can be supplied directly or specified for a local integrator."], ["Do we need two screens?", "No. The experience can also work with one touch screen."],],
    next: "interactive-prints",
  },
  "interactive-prints": {
    slug: "interactive-prints", title: "Interactive Prints", eyebrow: "Interactive Services 04 / 06",
    intro: "Paper still gets carried home. Make it open a model of the building when the buyer gets there.",
    hero: "/services/approved/interactive-prints.webp",
    includedImage: "/services/section-media/prints-included.webp",
    outputs: ["AR brochures", "Hoardings & boards", "Marker design", "WebAR delivery"],
    outputImages: ["/projects/catalog/abuja/image-4.webp", "/projects/catalog/aurum-one/image-2.webp", "/projects/catalog/amerat-park/image-3.webp", "/projects/catalog/nana-222/image-1.webp"],
    featuredMedia: [{ type: "youtube", src: "https://www.youtube.com/embed/AyBk7gLrLkQ", title: "Interactive Brochure | mimAR" }],
    showFacts: false,
    showProcessImage: false,
    process: [["Custom collateral", "We create custom marketing collateral around the campaign and user journey."], ["Experience design", "Print and interaction flows are designed to match the brand."], ["AR build", "3D content and interactions are optimized to load quickly."], ["Print & test", "The physical piece and digital experience are tested together."]],
    included: ["Brochure design", "Physical prints", "Custom app", "AR content build"],
    projects: ["aurum-one", "nana-222"],
    showProjects: false,
    faqs: [["Do you provide a custom app?", "Yes. We provide custom apps according to the project requirements."], ["Can we add other interactive AR features?", "Yes. Videos and other AR features can be added as required."], ["Can both exterior and interior spaces be included?", "Yes. Both can be included, including interiors across multiple floors."],],
    next: "property-explorer",
  },
  "property-explorer": {
    slug: "property-explorer", title: "Property Explorer", eyebrow: "Interactive Services 05 / 06",
    intro: "Buyers do not shop by unit number. They shop by floor, view and light - so the tool should let them.",
    hero: "/services/approved/property-explorer.webp",
    includedImage: "/services/section-media/property-included.webp",
    outputs: ["Filter by what matters", "View simulator", "Floor-plates", "Shortlist & lead"],
    outputImages: ["/projects/catalog/nomi-downtown/image-1.webp", "/projects/catalog/aark-residences/image-4.webp", "/projects/catalog/hmr/image-3.webp", "/projects/catalog/faisal-town-ii/image-1.webp"],
    featuredMedia: [{ type: "drive", src: "https://drive.google.com/file/d/1FzKVH3FZuCcJ8VsMYOmZlSVJStkBQRTq/preview", title: "Property Explorer | Mimar Studios" }],
    showFacts: false,
    showProcessImage: false,
    process: [["Inventory model", "Both the interior and exterior are modeled from the supplied project information."], ["Filters", "Price, availability, size, amenities, and day or night views are structured for exploration."], ["Build", "A custom executable or cloud deployment is created with CMS hookup."], ["Launch", "The experience is deployed for web and on-site use."]],
    included: ["Unit filter engine", "Floor-plate viewer", "Day & night views", "CRM linkage"],
    projects: ["nomi-downtown", "faisal-hills"],
    showProjects: false,
    faqs: [["Can it show sold units?", "Yes. Availability can sync from a sheet, CRM or API."], ["Which CRMs do you support?", "We connect to standard property CRMs and documented APIs."], ["Can agents use it in the gallery?", "Yes, when the experience is web-based. It works on compatible touchscreens and tablets."],],
    next: "smart-home",
  },
  "smart-home": {
    slug: "smart-home", title: "Virtual Smart Home", eyebrow: "Interactive Services 06 / 06",
    intro: "Automation is invisible in a brochure. Let the buyer dim the room, close the blinds and watch the house answer.",
    hero: "/services/approved/virtual-smart-home.webp",
    includedImage: "/services/section-media/smart-included.webp",
    outputs: ["Scene control", "Device demos", "Day cycle", "Showroom kiosk"],
    outputImages: ["/projects/catalog/the-garden-residences/image-1.webp", "/projects/catalog/abuja/image-6.webp", "/projects/catalog/faisal-town-ii/image-1.webp", "/projects/catalog/karma-trinity/image-7.webp"],
    featuredMedia: [{ type: "drive", src: "https://drive.google.com/file/d/1D-eNw-eAgOUzw9qPD3uWkqYrenz8FVac/preview", title: "Virtual Smart Home | Mimar Studios" }],
    showFacts: false,
    showProcessImage: false,
    process: [["Real-time build", "The interior and smart-home systems are recreated in an interactive engine."], ["Scene design", "Lighting, climate, blinds and device scenes are configured around realistic use cases."], ["Interactions", "Touch, voice control, panels and other custom smart-home interactions are added as required."], ["Deploy", "The kiosk or tablet build is installed and tested on the target system."]],
    included: ["Scene simulation", "Device demos", "Custom control panels", "Developer showroom setup"],
    projects: ["the-garden-residences", "360-residences"],
    showProjects: false,
    faqs: [["What equipment do we need?", "We provide recommendations; normally the setup uses compatible headsets and computer systems."], ["Can it match our automation brand?", "Yes. Controls and terminology can match the specified ecosystem."], ["Can we add custom interactions and panels?", "Yes. Interactions and control panels can be customized according to the requirement."],],
    next: "branding",
  },
  branding: {
    slug: "branding", title: "Branding", eyebrow: "Service 04 / 05",
    intro: "A strong project needs more than a logo. We build a clear identity system that holds together from the first presentation to the final campaign.",
    hero: "/services/branding/hero.png",
    includedImage: "/services/branding/hero.png",
    outputs: ["Brand Identity", "Corporate stationery", "Marketing collateral"],
    outputImages: ["/service-media/branding-identity.png", "/services/branding/corporate-stationery.jpg", "/services/branding/marketing-collateral.jpg"],
    outputLinks: [
      brandingMarketingSubServicePath("branding", "branding-collateral"),
      brandingMarketingSubServicePath("branding", "stationery"),
      brandingMarketingSubServicePath("branding", "marketing-collateral"),
    ],
    showFacts: false,
    processImage: "/services/branding/process.png",
    portfolio: [
      { title: "Olivia Residences", category: "Brand Manual", url: "https://online.fliphtml5.com/lutjp/rcen/" },
      { title: "Deca Properties", category: "Brand Manual", url: "https://online.fliphtml5.com/lutjp/dbnp/" },
      { title: "Aark Residences", category: "Brand Manual", url: "https://online.fliphtml5.com/lutjp/zphp/" },
      { title: "Trinity Residences", category: "Real Estate Project Brochure", url: "https://online.fliphtml5.com/lutjp/ucky/" },
      { title: "Aurum One", category: "Real Estate Project Brochure", url: "https://online.fliphtml5.com/lutjp/biyq/" },
      { title: "Serene Towers", category: "Real Estate Project Brochure", url: "https://online.fliphtml5.com/lutjp/nkfm/" },
      { title: "Beverly Hills Resorts", category: "Real Estate Project Brochure", url: "https://online.fliphtml5.com/lutjp/knih/" },
      { title: "Oak Square", category: "Real Estate Project Brochure", url: "https://online.fliphtml5.com/lutjp/seox/" },
      { title: "PIPE '22", category: "Real Estate Project Brochure", url: "https://online.fliphtml5.com/lutjp/amay/" },
    ],
    showProjects: false,
    process: [["Identity", "Logo, visual language, typography and colour systems are developed into a cohesive brand identity."], ["Application", "Brand identity is translated across stationery, business cards, packaging and branded merchandise."], ["Collateral", "Brochures, pamphlets, billboards, standees, invitations and promotional materials are designed for consistent communication."]],
    included: ["Logo system", "Typography & colour", "Brand guidelines", "Sales collateral"],
    projects: [],
    faqs: [["Can you create a complete identity from scratch?", "Yes. We can develop the strategy, naming direction, visual identity and complete guideline system."], ["Can you refresh an existing property brand?", "Yes. We can retain recognizable equity while improving the identity and how it works across digital and printed applications."], ["Do you design launch collateral too?", "Yes. Brochures, presentations, social templates, signage and other launch materials can be included in the scope."], ["Can you arrange printing as well?", "Yes. We can manage printing and production for approved stationery, brochures, packaging and other brand collateral for our clients."]],
    next: "marketing",
  },
  marketing: {
    slug: "marketing", title: "Marketing", eyebrow: "Service 05 / 05",
    intro: "Renders and animations only sell a project if the right people see them. We plan the campaign around the same visual assets we produce.",
    hero: "/service-media/marketing-hero.png",
    includedImage: "/service-media/marketing-hero.png",
    outputs: ["Digital Marketing", "Social Media Marketing", "Web Development", "SEO & Online Visibility"],
    outputImages: ["/service-media/marketing-digital.png", "/service-media/marketing-social.png", "/service-media/marketing-web.png", "/service-media/marketing-seo.png"],
    outputLinks: [
      brandingMarketingSubServicePath("marketing", "digital-marketing"),
      brandingMarketingSubServicePath("marketing", "social-media-marketing"),
      brandingMarketingSubServicePath("marketing", "web-development"),
      brandingMarketingSubServicePath("marketing", "seo"),
    ],
    processImage: "/service-media/marketing-process.png",
    showFacts: false,
    facts: [["14+ countries served", "Reach"], ["120+ B2B clients", "Track record"], ["Renders to launch", "Scope"], ["SEO, paid & social", "Channels"]],
    process: [["Strategy", "Goals, target audiences and digital channels are defined to establish a focused marketing direction."], ["Content", "Social media, campaigns and digital content are developed to communicate the brand and engage its audience."], ["Digital Presence", "Websites and online platforms are designed and developed to create a strong, accessible digital presence."], ["Growth", "SEO and digital optimization improve visibility, reach and long-term online performance."]],
    included: ["Social Media Content", "Website & Landing Pages", "SEO & Search Optimization"],
    projects: [],
    portfolio: [
      { title: "Faisal Town", category: "Website", url: "https://faisaltowngroup.com/" },
      { title: "Faisal Heights", category: "Website", url: "https://faisalheights.com/" },
      { title: "Union Tower", category: "Website", url: "https://uniontower.mimar.live/" },
      { title: "Al Ashraf", category: "Website", url: "https://al-ashraf.mimar.live/" },
      { title: "Park One", category: "Website", url: "https://parkone.com.pk/" },
      { title: "Serene Towers", category: "Website", url: "https://serenetower.com/" },
      { title: "Orchard Lake Farmhouses", category: "Website", url: "https://olfislamabad.mimar.live/" },
      { title: "Sunset Oasis", category: "Website", url: "https://sunset-oasis-resort.online/" },
      { title: "Azure", category: "Website", url: "https://azure-retreat.online/" },
      { title: "Garden Residences", category: "Website", url: "https://garden.mimar.live/" },
      { title: "Aurum One", category: "Website", url: "https://aurumone.com.pk/" },
      { title: "Deca Properties", category: "Website", url: "https://deca-properties.online/" },
      { title: "Faisal Jewels", category: "Website", url: "https://faisaljewel.mimar.live/" },
      { title: "360 Residences", category: "Website", url: "https://hajvairydevelopers.com/" },
      { title: "Digital Marketing Services", category: "Services Presentation", url: "https://docs.google.com/presentation/d/1z758oMhEgGaUf_Z__rUhyeg3OH_wFFDZ5gvfS8tx9tY/edit" },
    ],
    showProjects: false,
    faqs: [["Do you design the brand as well as run the campaign?", "Yes. Brand identity, collateral and campaign strategy are handled as one integrated service."], ["Can you build a project microsite or landing page?", "Yes. Web development is part of the service, often built around the same renders and tours we produce."], ["Do you handle paid and organic together?", "Yes. SEO, content, paid social and search are planned as one channel mix, not separately."],],
    next: "architectural-design",
  },
};
