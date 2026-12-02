import type { VideoInfo } from "@/lib/video-schema";

/**
 * The YouTube videos embedded in the migrated articles (all on the studio's own channel, @360mimar).
 * Names, upload dates and lengths were read from each video's public YouTube page on 2 Dec 2026; the
 * descriptions are written here from the title (YouTube's own are cut off and carry emoji and
 * handles). Add an entry when an article gets a new embed: without one it gets no VideoObject.
 */
type YouTubeVideo = { name: string; description: string; uploadDate: string; duration?: string };

export const YOUTUBE_VIDEOS: Record<string, YouTubeVideo> = {
  fqLvUVcDMsI: {
    name: "Society Animations | Architecture Cinematics",
    description: "Architecture cinematics by Mimar Studios (mimAR): the society animations showreel.",
    uploadDate: "2022-05-30",
    duration: "PT1M17S",
  },
  "KQBKD6ap-Wk": {
    name: "This Can Be Your Reality - The Future Is Here | #Expo2020Dubai",
    description: "Mimar Studios (mimAR) at Expo 2020 Dubai, showing its latest 3D and VR technology for real estate.",
    uploadDate: "2021-10-30",
    duration: "PT1M50S",
  },
  FpS1b3TqV6k: {
    name: "Virtual Model Apartments | VR 360° Walk-through",
    description: "A VR 360° walk-through of virtual model apartments by Mimar Studios, so buyers can explore a property before it is built.",
    uploadDate: "2021-10-08",
    duration: "PT1M15S",
  },
  "5q_YMPbEuHg": {
    name: "Architectural Animation Showreel | mimAR",
    description: "The architectural animation showreel of Mimar Studios (mimAR): atmospheric 3D visuals for real estate projects.",
    uploadDate: "2021-11-21",
    duration: "PT2M39S",
  },
  Y1xmbHErvXU: {
    name: "3D Interior Animation - Exterior Views | Residential Project - mimAR",
    description: "3D interior animation and exterior views of the West Canal Residences residential project, produced by Mimar Studios.",
    uploadDate: "2022-07-27",
    duration: "PT54S",
  },
  vZUtT3iBPQE: {
    name: "Interior 3D Visualization | Theme Park Residencia - mimAR",
    description: "Interior 3D visualization of Theme Park Residencia, produced by Mimar Studios.",
    uploadDate: "2020-11-17",
  },
  "4Xll2XuQu8U": {
    name: "Exterior visualization - DreamVille Mall 3D | mimAR",
    description: "Exterior 3D visualization of DreamVille Mall, produced by Mimar Studios.",
    uploadDate: "2021-03-05",
    duration: "PT1M",
  },
  wZ7WsZQjaRQ: {
    name: "Web Virtual Tours",
    description: "Web virtual tours of commercial and residential spaces, designed and produced by Mimar Studios for a Dubai developer.",
    uploadDate: "2022-07-24",
    duration: "PT36S",
  },
  "8_7smVwTaxs": {
    name: "Interior + Exterior Visualization | Cinematics Airport Residency",
    description: "Interior and exterior cinematics of the Airport Residency residential building, produced by Mimar Studios.",
    uploadDate: "2022-08-03",
    duration: "PT1M2S",
  },
  "9kPFOznA6-o": {
    name: "3D Interior & Exterior Visualization | Gardenia Livings - mimAR",
    description: "3D interior and exterior visualization of the Gardenia Livings residential apartments, produced by Mimar Studios.",
    uploadDate: "2022-08-10",
    duration: "PT1M17S",
  },
};

/** The VideoObject data for an embedded YouTube video, or undefined when it is not listed above. */
export function youtubeVideoInfo(id: string): VideoInfo | undefined {
  const video = YOUTUBE_VIDEOS[id];
  if (!video) return undefined;
  return {
    ...video,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    embedUrl: `https://www.youtube.com/embed/${id}`,
  };
}
