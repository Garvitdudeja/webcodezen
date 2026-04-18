export function generateBlogJsonLd(blog: {
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  publishedDate: Date | string | null;
  updatedAt: Date | string;
  slug: string;
  metaTitle?: string;
  metaDescription?: string;
}) {
  const siteUrl = "https://www.webcodezen.com";

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.metaTitle || blog.title,
    description: blog.metaDescription || blog.excerpt,
    image: blog.image ? `${siteUrl}${blog.image}` : undefined,
    author: {
      "@type": "Organization",
      name: blog.author || "WebCodeZen Solutions",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "WebCodeZen Solutions",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/assets/images/logo/webcodezen_logo.png`,
      },
    },
    datePublished: blog.publishedDate
      ? new Date(blog.publishedDate).toISOString()
      : undefined,
    dateModified: new Date(blog.updatedAt).toISOString(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${blog.slug}`,
    },
    url: `${siteUrl}/blog/${blog.slug}`,
  };
}
