import "server-only";

/**
 * Latest posts from the studio's Instagram (@360mimar), through Meta's Instagram API with an access
 * token for that professional account (INSTAGRAM_ACCESS_TOKEN). With no token, or when Meta is
 * unreachable, this returns [] and the page shows a "Follow us" card instead, so nothing breaks.
 *
 * Long-lived tokens last 60 days: refresh it before then (Meta's refresh_access_token endpoint) and
 * update the environment variable on Hostinger.
 */

export type InstagramPost = {
  id: string;
  permalink: string;
  /** The picture (a video's cover frame). */
  image: string;
  caption: string;
  isVideo: boolean;
  /** When it was posted (ISO 8601), as Meta reports it. Empty if Meta sent none. */
  postedAt: string;
};

type MediaItem = {
  id: string;
  caption?: string;
  media_type?: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
};

const FIELDS = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";

/** Turns the API's media list into posts the page can show; drops anything without a picture or link. */
export function toPosts(items: MediaItem[], limit: number): InstagramPost[] {
  return items
    .map((item) => {
      const isVideo = item.media_type === "VIDEO";
      const image = isVideo ? item.thumbnail_url : item.media_url;
      if (!image || !item.permalink?.startsWith("https://www.instagram.com/")) return null;
      return { id: item.id, permalink: item.permalink, image, caption: (item.caption ?? "").trim(), isVideo, postedAt: item.timestamp ?? "" };
    })
    .filter((post): post is InstagramPost => post !== null)
    .slice(0, limit);
}

export async function getInstagramPosts(limit = 8): Promise<InstagramPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!token) return [];
  try {
    const url = `https://graph.instagram.com/me/media?fields=${FIELDS}&limit=${limit * 2}&access_token=${encodeURIComponent(token)}`;
    // Refreshed hourly; the picture links Meta gives out are signed and expire, so they must not be kept long.
    const response = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) {
      console.error("[instagram] feed refused:", response.status);
      return [];
    }
    const body = (await response.json()) as { data?: MediaItem[] };
    return toPosts(body.data ?? [], limit);
  } catch (err) {
    console.error("[instagram] could not load the feed:", err instanceof Error ? err.message : err);
    return [];
  }
}
