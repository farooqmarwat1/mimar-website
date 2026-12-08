import type { Locale } from "@/i18n/config";

// Extra copy and picture choices for /about-us/studio (EN and AR). Everything else comes from studio.ts.

/** `date` is the day the picture was taken (YYYY-MM-DD). Shown beside the title; left out until it is known. */
/** A picture of the "Life at Mimar" grid: a small label, a short title and when it happened. */
type Shot = { src: string; tag: string; title: string; iso: string; when: string };

type StudioV3Copy = { playFilm: string; momentTitle: string; shots: Shot[] };

const file = (name: string) => `/about/studio/mimar-studios-${name}`;

// Which picture each event belongs to, in grid order. Events and dates are from the studio's GM (8 Dec 2026).
// Open points to confirm with the GM: the 5th anniversary day (the studio started in summer 2019, so "Summer 2024"
// until the day is known) and the 2021 Property Expo dates (3-5 Sep 2021, from ICCI's event page; the GM's note also says "April 2019").
const sources = [
  file("team-group-photo-pakistan-flag.webp"),
  file("team-award-trophies.webp"),
  file("team-hec-grant-islamabad-office.webp"),
  file("office-tour-visitors.webp"),
  file("team-snow-trip.webp"),
  file("visitors-studio-lounge.webp"),
];

/** [label above, title, machine-readable date, date as shown] */
const shots = (rows: [string, string, string, string][]): Shot[] => rows.map(([tag, title, iso, when], index) => ({ src: sources[index], tag, title, iso, when }));

export const studioExtras: Record<Locale, StudioV3Copy> = {
  en: {
    playFilm: "Play film",
    momentTitle: "A moment at the studio",
    shots: shots([
      ["In-house event", "Pakistan Day", "2024-03-23", "23 March 2024"],
      ["Studio event", "Mimar's 5th anniversary", "2024", "Summer 2024"],
      ["Islamabad office", "After winning the HEC grant", "2022-11-24", "24 November 2022"],
      ["Property Expo '21", "ICCI President visits mimAR", "2021-09-03", "3–5 September 2021"],
      ["Studio life", "Office trip", "2023-11", "November 2023"],
      ["Property Expo '21", "Visit to the studio lounge", "2021-09-03", "3–5 September 2021"],
    ]),
  },
  ar: {
    playFilm: "تشغيل الفيلم",
    momentTitle: "لحظة في الاستوديو",
    shots: shots([
      ["فعالية داخلية", "يوم باكستان", "2024-03-23", "٢٣ مارس ٢٠٢٤"],
      ["فعالية الاستوديو", "الذكرى الخامسة لمعمار", "2024", "صيف ٢٠٢٤"],
      ["مكتب إسلام آباد", "بعد الفوز بمنحة لجنة التعليم العالي", "2022-11-24", "٢٤ نوفمبر ٢٠٢٢"],
      ["معرض العقارات ٢٠٢١", "رئيس غرفة تجارة وصناعة إسلام آباد يزور معمار", "2021-09-03", "٣–٥ سبتمبر ٢٠٢١"],
      ["الحياة في الاستوديو", "رحلة المكتب", "2023-11", "نوفمبر ٢٠٢٣"],
      ["معرض العقارات ٢٠٢١", "زيارة إلى صالة الاستوديو", "2021-09-03", "٣–٥ سبتمبر ٢٠٢١"],
    ]),
  },
};

/** One picture per row of the team list (studio.ts `disciplines`, same order). */
export const studioRolePics = [
  file("team-new-year-celebration.webp"),
  file("team-expo-stand-guests.webp"),
  file("architects-design-review.webp"),
  file("vr-apartment-walkthrough-review.webp"),
  file("team-working-islamabad-office.webp"),
];

/** Cover picture of the founder's film, shown until the visitor presses play. */
export const studioFilmPoster = file("event-presentation.webp");

/** The picture that fills the large "NSTP" lettering. */
export const studioLetteringPic = file("team-new-year-celebration.webp");
