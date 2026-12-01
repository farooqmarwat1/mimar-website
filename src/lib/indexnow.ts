import { siteConfig } from "@/lib/site-config";
import { siteUrl } from "@/lib/site-url";

/**
 * IndexNow (indexnow.org): tells Bing, Yandex and the other engines that take part that an article
 * was published, changed or removed. Google does not use it. The key is public by design: the
 * engines check it against public/<key>.txt to see that the sender controls the site.
 */
export const INDEXNOW_KEY = "370b0ff5ea3db703c8dba2fcd85817b3";

/** An article's public URLs; the Arabic one only when that version exists. */
export const articleUrls = (path: string, hasArabic: boolean) => [siteUrl(path), ...(hasArabic ? [siteUrl(`/ar${path}`)] : [])];

/** Sends the URLs from the live site only. Never throws: a failed ping must not fail a publish. */
export async function pingIndexNow(urls: string[]): Promise<void> {
  const host = new URL(siteConfig.url).hostname;
  if (process.env.NODE_ENV !== "production" || host !== "mim.archi" || urls.length === 0) return;
  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${siteConfig.url}/${INDEXNOW_KEY}.txt`, urlList: urls }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error("[indexnow] refused:", response.status);
  } catch (err) {
    console.error("[indexnow] could not send:", err instanceof Error ? err.message : err);
  }
}
