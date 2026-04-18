export function calculateReadingTime(html: string): number {
  const text = html.replace(/<[^>]*>/g, "").trim();
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

export function formatBlogDate(date: Date | string): {
  day: string;
  month: string;
  full: string;
} {
  const d = new Date(date);
  return {
    day: d.getDate().toString().padStart(2, "0"),
    month: d
      .toLocaleDateString("en-US", { month: "short" })
      .toUpperCase(),
    full: d.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }),
  };
}
