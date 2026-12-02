import type { ThreeDVisualizationSubService } from "@/lib/three-d-visualization-sub-services";
import { videoObjectJsonLd, type VideoInfo } from "@/lib/video-schema";
import type { Locale } from "@/i18n/config";

/**
 * VideoObjects for the videos a visitor can play on a 3D visualization sub-page (today: Cinematics):
 * the client showreels (Google Drive embeds) and the slide clips that have a real video file. The
 * upload date is when the video was first published on this site (the first commit that added it,
 * SEO_MIGRATION.md point 12/14): the showreels with the first build on 24 Sep 2026, the clips on
 * 24 or 30 Sep 2026. Slides with no video are skipped.
 */
const SHOWREELS_PUBLISHED = "2026-09-24";
const CLIP_PUBLISHED: Record<string, string> = { "exterior-1": "2026-09-24" };
const CLIP_DEFAULT_PUBLISHED = "2026-09-30";

const clipDate = (file: string) => CLIP_PUBLISHED[file.split("/").pop()!.replace(/\.[a-z0-9]+$/i, "")] ?? CLIP_DEFAULT_PUBLISHED;

export function subServiceVideos(service: ThreeDVisualizationSubService, lang: Locale = "en") {
  const ar = lang === "ar";
  const videos: VideoInfo[] = [];

  for (const media of service.media ?? []) {
    const label = media.title.replace(/^\d+\s*-\s*/, "");
    videos.push({
      name: ar ? `${label} - عرض سينمائي` : `${label} - cinematic showreel`,
      description: ar ? `عرض سينمائي لمشروع ${label} من استوديوهات معمار.` : `Cinematic showreel of the ${label} project by Mimar Studios.`,
      uploadDate: SHOWREELS_PUBLISHED,
      thumbnail: media.poster ?? service.hero,
      embedUrl: media.src,
    });
  }

  for (const section of service.sections) {
    let clip = 0;
    for (const slide of section.slides ?? []) {
      if (!slide.video) continue;
      clip += 1;
      videos.push({
        name: ar ? `${section.heading} - مقطع ${clip}` : `${section.heading} - clip ${clip}`,
        description: section.body[0] ?? section.heading,
        uploadDate: clipDate(slide.video),
        thumbnail: slide.image,
        contentUrl: slide.video,
      });
    }
  }

  return videos.flatMap((video) => {
    const node = videoObjectJsonLd(video);
    return node ? [node] : [];
  });
}
