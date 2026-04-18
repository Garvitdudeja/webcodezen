import { XMLParser } from "fast-xml-parser";

export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  published: string;
  publishedFormatted: string;
  description: string;
  url: string;
}

const CHANNEL_ID = "UCaR5N03AmdJyTYtyOimOgSQ";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export async function fetchYouTubeVideos(): Promise<YouTubeVideo[]> {
  try {
    const res = await fetch(FEED_URL, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error(`YouTube RSS fetch failed: ${res.status}`);

    const xml = await res.text();
    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "@_",
    });
    const parsed = parser.parse(xml);
    const entries = parsed.feed?.entry;

    if (!entries) return [];

    const items = Array.isArray(entries) ? entries : [entries];

    return items.map((entry: any) => {
      const videoId = entry["yt:videoId"] || "";
      const title = entry.title || "";
      const published = entry.published || "";
      const description = (entry["media:group"]?.["media:description"] || "").slice(0, 200);

      return {
        id: videoId,
        title,
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        published,
        publishedFormatted: formatDate(published),
        description,
        url: `https://www.youtube.com/watch?v=${videoId}`,
      };
    });
  } catch (error) {
    console.error("Failed to fetch YouTube feed:", error);
    return [];
  }
}
