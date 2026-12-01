import { blogFeed } from "@/lib/feed";

// Same refresh as the sitemap: publishing in /admin refreshes it at once, hourly is the safety net.
export const revalidate = 3600;

export async function GET() {
  return blogFeed("en");
}
