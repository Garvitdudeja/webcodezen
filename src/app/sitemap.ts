import type { MetadataRoute } from "next";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { services } from "@/data/services";

const siteUrl = "https://www.webcodezen.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connectDB();
  const blogs = await Blog.find({ published: true }).select("slug updatedAt").lean();

  const blogUrls: MetadataRoute.Sitemap = blogs.map((blog: any) => ({
    url: `${siteUrl}/blog/${blog.slug}`,
    lastModified: blog.updatedAt,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const serviceUrls: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${siteUrl}/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/about-us`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/contact-us`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    ...serviceUrls,
    ...blogUrls,
  ];
}
