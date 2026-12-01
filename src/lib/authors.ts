/**
 * The people behind the blog (owner, 1 Dec 2026): Farooq and Rabia write the articles, Misha
 * (General Manager) supervises them and is shown as the reviewer on every article. Each has a
 * page at /authors/<slug>/ (and /ar/authors/<slug>/), linked from the byline under an article's
 * title, and a Person node in the article's structured data (SEO_MIGRATION.md point 49).
 *
 * The bios are written from the owner's details (name and role) only: no photo, no LinkedIn, no
 * invented credentials. They use the person's name, not a pronoun, and the Arabic avoids gendered
 * verbs and job titles (activity nouns such as "كتابة المدونة"), so nothing is assumed about anyone.
 * Add a surname, photo or profile link here once the owner supplies one.
 *
 * Pure module: used by the public pages, the sitemap, the admin form and the tests.
 */
import type { Locale } from "@/i18n/config";

export const AUTHOR_SLUGS = ["farooq", "rabia", "misha"] as const;
export type AuthorSlug = (typeof AUTHOR_SLUGS)[number];

export type Author = {
  slug: AuthorSlug;
  name: Record<Locale, string>;
  role: Record<Locale, string>;
  /** Writes articles (shown as "By"); otherwise reviews them. */
  writes: boolean;
  bio: Record<Locale, string[]>;
  /** Meta description of the author page. */
  description: Record<Locale, string>;
};

export const AUTHORS: Record<AuthorSlug, Author> = {
  farooq: {
    slug: "farooq",
    name: { en: "Farooq", ar: "فاروق" },
    role: { en: "SEO Specialist", ar: "تحسين محركات البحث (SEO)" },
    writes: true,
    bio: {
      en: [
        "Farooq is the SEO specialist at Mimar Studios and one of the two writers of the studio's blog.",
        "Farooq's articles cover real estate technology, virtual and augmented reality and the metaverse: the tools developers, agents and buyers use to present, market and sell property today.",
        "Every article Farooq writes is reviewed by Misha, General Manager of Mimar Studios, before it is published.",
      ],
      ar: [
        "مهام فاروق في استوديوهات معمار: تحسين محركات البحث (SEO) والكتابة لمدونة الاستوديو.",
        "تتناول مقالات فاروق تقنيات العقارات والواقع الافتراضي والمعزز والميتافيرس: الأدوات التي يستخدمها المطورون والوسطاء والمشترون اليوم لعرض العقارات وتسويقها وبيعها.",
        "تمر كل مقالة لفاروق بمراجعة ميشا، من الإدارة العامة لاستوديوهات معمار، قبل نشرها.",
      ],
    },
    description: {
      en: "Articles by Farooq, SEO specialist at Mimar Studios, on real estate technology, virtual and augmented reality and the metaverse.",
      ar: "مقالات فاروق من فريق تحسين محركات البحث في استوديوهات معمار عن تقنيات العقارات والواقع الافتراضي والمعزز والميتافيرس.",
    },
  },
  rabia: {
    slug: "rabia",
    name: { en: "Rabia", ar: "رابعة" },
    role: { en: "Blog Writer", ar: "كتابة المدونة" },
    writes: true,
    bio: {
      en: [
        "Rabia is the blog writer at Mimar Studios and one of the two writers of the studio's blog.",
        "Rabia's articles cover 3D visualization, architectural rendering and architecture: how renders, walkthroughs, animation and design services help developers, architects and buyers see a project before it is built.",
        "Every article Rabia writes is reviewed by Misha, General Manager of Mimar Studios, before it is published.",
      ],
      ar: [
        "مهام رابعة في استوديوهات معمار: كتابة مقالات مدونة الاستوديو.",
        "تتناول مقالات رابعة التصور ثلاثي الأبعاد والإظهار المعماري والعمارة: كيف يساعد الرندر والجولات المعمارية والرسوم المتحركة وخدمات التصميم المطورين والمعماريين والمشترين على رؤية المشروع قبل بنائه.",
        "تمر كل مقالة لرابعة بمراجعة ميشا، من الإدارة العامة لاستوديوهات معمار، قبل نشرها.",
      ],
    },
    description: {
      en: "Articles by Rabia, blog writer at Mimar Studios, on 3D visualization, architectural rendering, walkthroughs and architecture.",
      ar: "مقالات رابعة في مدونة استوديوهات معمار عن التصور ثلاثي الأبعاد والإظهار المعماري والجولات المعمارية والعمارة.",
    },
  },
  misha: {
    slug: "misha",
    name: { en: "Misha", ar: "ميشا" },
    role: { en: "General Manager", ar: "الإدارة العامة" },
    writes: false,
    bio: {
      en: [
        "Misha is the General Manager of Mimar Studios and supervises the studio's blog.",
        "Misha reviews the articles written by Farooq and Rabia, so what the blog says about architecture, 3D visualization and real estate technology matches how Mimar Studios works with its clients.",
      ],
      ar: [
        "مهام ميشا في استوديوهات معمار: الإدارة العامة للاستوديو والإشراف على مدونته.",
        "تمر مقالات فاروق ورابعة بمراجعة ميشا، لتتوافق محتويات المدونة عن العمارة والتصور ثلاثي الأبعاد وتقنيات العقارات مع طريقة عمل استوديوهات معمار مع عملائها.",
      ],
    },
    description: {
      en: "Misha, General Manager of Mimar Studios, supervises the studio's blog and reviews every article on architecture and 3D visualization.",
      ar: "ميشا من الإدارة العامة لاستوديوهات معمار: الإشراف على مدونة الاستوديو ومراجعة مقالاتها عن العمارة والتصور ثلاثي الأبعاد.",
    },
  },
};

/** The person shown as reviewer on every article. */
export const REVIEWER: AuthorSlug = "misha";

export const isAuthorSlug = (value: unknown): value is AuthorSlug => typeof value === "string" && (AUTHOR_SLUGS as readonly string[]).includes(value);

/** The writers an article can be credited to (the /admin picker). */
export const WRITERS = AUTHOR_SLUGS.filter((slug) => AUTHORS[slug].writes);

/** English path of an author's page; pass it through localeHref for /ar. */
export const authorPath = (slug: AuthorSlug) => `/authors/${slug}`;

/**
 * Which writer covers which blog category. An article without a chosen author is credited by its
 * first category (in blogCategories order): real estate technology and AR/VR (with the metaverse
 * articles filed there) to Farooq, 3D visualization and architecture to Rabia.
 */
export const CATEGORY_WRITER: Record<string, AuthorSlug> = {
  "real-estate-tech": "farooq",
  "vr-real-estate": "farooq",
  "3d-visualization": "rabia",
  architecture: "rabia",
};

/** The writer when nothing else decides it. */
export const DEFAULT_WRITER: AuthorSlug = "rabia";

/**
 * The writer of an article: the one chosen in /admin, else by its blog categories (the first one
 * with a writer), else DEFAULT_WRITER. Built-in copies carry no categories; callers fill them in
 * from blogCategories (see articleCategories in legacy-seo.ts).
 */
export function articleWriter(article: { author?: string; categories?: string[] }): AuthorSlug {
  if (isAuthorSlug(article.author) && AUTHORS[article.author].writes) return article.author;
  for (const category of article.categories ?? []) {
    const writer = CATEGORY_WRITER[category];
    if (writer) return writer;
  }
  return DEFAULT_WRITER;
}

export const authorName = (slug: AuthorSlug, lang: Locale) => AUTHORS[slug].name[lang];
export const authorRole = (slug: AuthorSlug, lang: Locale) => AUTHORS[slug].role[lang];
