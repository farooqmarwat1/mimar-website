import Image from "next/image";
import { aboutContent } from "@/content/pages/about-us";
import { localizeDigitsDeep, type Locale } from "@/i18n/config";
import { splitInlineLinks } from "@/lib/content-blocks";

// Pictures and grouped lists for /about-us (AboutView).

export const serviceImage: Record<string, string> = {
  "/services/architectural-design": "/projects/catalog/dha-multan-highrise/image-1.webp",
  "/services/3d-visualization": "/services/3d-rendering-2026.webp",
  "/services/interactive-services": "/services/approved/dual-screen.webp",
  "/services/branding": "/services/branding/hero.png",
  "/services/marketing": "/service-media/marketing-hero.png",
};

type YearGroup = { year: string; items: string[] };

/** Groups "Event 2026 - City" lines by year, newest first. Expo 2020 ran into 2022, so it sits with 2022. */
function groupByYear(items: string[], lang: Locale): YearGroup[] {
  const map = new Map<string, string[]>();
  for (const item of items) {
    const found = item.match(/20\d\d/);
    let year = found ? found[0] : "";
    let text = item;
    if (year === "2020") year = "2022";
    else if (year) text = item.replace(new RegExp(`\\s*${year}`), "").replace(/\s{2,}/g, " ");
    map.set(year, [...(map.get(year) ?? []), text]);
  }
  return [...map.entries()].sort((a, b) => Number(b[0]) - Number(a[0])).map(([year, list]) => ({ year: localizeDigitsDeep(year, lang), items: localizeDigitsDeep(list, lang) }));
}

/** Timeline rows grouped by year, oldest first, with the season ("Summer", "Late") kept as a note. */
function timelineByYear(rows: [string, string][], lang: Locale) {
  const groups: { year: string; events: { note: string; text: string }[] }[] = [];
  for (const [date, text] of rows) {
    const found = date.match(/20\d\d/);
    const year = found ? found[0] : date;
    const note = found ? date.replace(year, "").trim() : "";
    const last = groups[groups.length - 1];
    const entry = { note, text };
    if (last && last.year === year) last.events.push(entry);
    else groups.push({ year, events: [entry] });
  }
  return localizeDigitsDeep(groups, lang);
}

/** The service tiles, awards-year rows and timeline years, in one language. */
export function aboutData(lang: Locale) {
  const raw = aboutContent[lang];
  const c = localizeDigitsDeep(raw, lang);
  const services = c.services.map(([title, body]) => {
    const part = splitInlineLinks(title).find((piece) => piece.href);
    return { href: part?.href ?? "/services", name: part?.text ?? title, body };
  });
  return { services, expoYears: groupByYear(raw.participations, lang), timelineYears: timelineByYear(raw.timeline, lang) };
}

/** Any picture from /public, filling its (relative) parent. High quality; the source files are 1600px or wider. */
export function Pic({ src, alt, sizes, className = "object-cover", priority }: { src: string; alt: string; sizes: string; className?: string; priority?: boolean }) {
  return <Image src={src} alt={alt} fill quality={90} sizes={sizes} priority={priority} className={className} />;
}

/** One sharp picture per team role, in the order of the teamRows (architects, 3D, interactive, brand and marketing). */
export const teamPics: { src: string; en: string; ar: string; fit?: string }[] = [
  { src: "/projects/catalog/dha-multan-highrise/image-1.webp", en: "Architectural design render of DHA Multan Highrise by Mimar Studios", ar: "رندر التصميم المعماري لبرج دي إتش إيه ملتان من استوديوهات معمار" },
  { src: "/projects/catalog/aark-residences/image-2.webp", en: "Night exterior render of Aark Residences by Mimar Studios", ar: "رندر ليلي للواجهة الخارجية لآرك ريزيدنسز من استوديوهات معمار" },
  { src: "/services/approved/vr-experiences.webp", en: "A virtual reality walkthrough of an interior", ar: "تجربة واقع افتراضي لتصميم داخلي", fit: "object-[30%_50%]" },
  { src: "/services/branding/hero.png", en: "Brand identity and marketing material for a real estate project", ar: "هوية تجارية ومواد تسويقية لمشروع عقاري" },
];

/** The Karma Trinity lobby render behind the "How we design" slider. */
export const approachPic = { src: "/projects/catalog/karma-trinity/image-1.webp", en: "Reception lobby render of Karma Trinity by Mimar Studios", ar: "رندر لبهو الاستقبال في كارما ترينيتي من استوديوهات معمار" };
