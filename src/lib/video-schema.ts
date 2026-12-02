/**
 * schema.org VideoObject for videos a visitor presses play on (SEO_MIGRATION.md point 50). Google needs a
 * name, description, thumbnail and upload date, so a video without a real poster image is left out
 * rather than given a made-up one. Decorative background loops (hero, about, contact) get no markup.
 */
import { siteConfig } from "./site-config";

export type VideoInfo = {
  name: string;
  description: string;
  /** Date the video was first published, "YYYY-MM-DD". */
  uploadDate: string;
  /** Poster image: a site path or a full URL. */
  thumbnail: string;
  /** The video file, when it is hosted here. */
  contentUrl?: string;
  /** The player URL, for an embedded video (YouTube, Google Drive). */
  embedUrl?: string;
  /** ISO 8601 length, e.g. "PT1M17S". */
  duration?: string;
};

const absolute = (value: string) => (/^https?:\/\//.test(value) ? value : new URL(value, siteConfig.url).toString());

export function videoObjectJsonLd(video: VideoInfo) {
  if (!video.contentUrl && !video.embedUrl) return undefined;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.name,
    description: video.description,
    thumbnailUrl: [absolute(video.thumbnail)],
    uploadDate: video.uploadDate,
    duration: video.duration,
    contentUrl: video.contentUrl ? absolute(video.contentUrl) : undefined,
    embedUrl: video.embedUrl,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}
