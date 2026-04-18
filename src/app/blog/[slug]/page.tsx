import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";
import HamburgerMenu from "@/components/HamburgerMenu";
import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";
import ClientScripts from "@/components/ClientScripts";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { formatBlogDate } from "@/lib/utils/blog";
import { generateBlogJsonLd } from "@/lib/utils/jsonld";
import ViewCounter from "./ViewCounter";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connectDB();
  const { slug } = await params;
  const blog = (await Blog.findOne({ slug, published: true }).lean()) as any;
  if (!blog) return { title: "Blog Not Found" };

  const title = blog.metaTitle || blog.title;
  const description = blog.metaDescription || blog.excerpt;

  return {
    title,
    description,
    keywords: blog.tags || [],
    alternates: { canonical: `https://www.webcodezen.com/blog/${slug}` },
    openGraph: {
      title,
      description,
      url: `https://www.webcodezen.com/blog/${slug}`,
      images: blog.ogImage || blog.image ? [blog.ogImage || blog.image] : [],
      type: "article",
      publishedTime: blog.publishedDate
        ? new Date(blog.publishedDate).toISOString()
        : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  await connectDB();
  const { slug } = await params;

  const blog = (await Blog.findOne({ slug, published: true }).lean()) as any;
  if (!blog) notFound();

  const relatedPosts = await Blog.find({
    published: true,
    category: blog.category,
    _id: { $ne: blog._id },
  })
    .sort({ createdAt: -1 })
    .limit(3)
    .lean();

  const categories = await Blog.distinct("category", { published: true });
  const allTags = await Blog.distinct("tags", { published: true });

  const date = formatBlogDate(blog.publishedDate || blog.createdAt);
  const jsonLd = generateBlogJsonLd(blog);
  const shareUrl = `https://www.webcodezen.com/blog/${blog.slug}`;
  const shareTitle = encodeURIComponent(blog.title);

  return (
    <>
      <div className="body-overlay"></div>
      <Preloader />
      <BackToTop />
      <HamburgerMenu />
      <Header />
      <Header sticky />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="primary" className="site-main">
            <div className="top-space-30"></div>
            <PageHeader
              title="Blog Details"
              breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: "Blog Details" },
              ]}
            />

            {/* JSON-LD */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <section className="tj-blog-section section-gap">
              <div className="container">
                <div className="row row-gap-5">
                  <div className="col-lg-8">
                    <div className="post-details-wrapper">
                      {blog.image && (
                        <div className="blog-images">
                          <img src={blog.image} alt={blog.title} />
                        </div>
                      )}
                      <h2 className="title">{blog.title}</h2>
                      <div className="blog-category-two">
                        <div className="category-item">
                          <div className="cate-icons">
                            <i className="tji-user"></i>
                          </div>
                          <div className="cate-text">
                            <span className="degination">Authored by</span>
                            <h6 className="title">{blog.author}</h6>
                          </div>
                        </div>
                        <div className="category-item">
                          <div className="cate-icons">
                            <i className="tji-calendar"></i>
                          </div>
                          <div className="cate-text">
                            <span className="degination">Date Released</span>
                            <h6 className="text">{date.full}</h6>
                          </div>
                        </div>
                        <div className="category-item">
                          <div className="cate-icons">
                            <i className="tji-clock"></i>
                          </div>
                          <div className="cate-text">
                            <span className="degination">Reading Time</span>
                            <h6 className="text">{blog.readingTime} min read</h6>
                          </div>
                        </div>
                        <div className="category-item">
                          <div className="cate-icons">
                            <i className="tji-folder"></i>
                          </div>
                          <div className="cate-text">
                            <span className="degination">Category</span>
                            <h6 className="text">{blog.category}</h6>
                          </div>
                        </div>
                      </div>

                      <div
                        className="blog-text"
                        dangerouslySetInnerHTML={{ __html: blog.content }}
                      />

                      <div className="tj-tags-post">
                        {blog.tags?.length > 0 && (
                          <div className="tagcloud">
                            <span>Tags:</span>
                            {blog.tags.map((tag: string) => (
                              <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>
                                {tag}
                              </Link>
                            ))}
                          </div>
                        )}
                        <div className="post-share">
                          <ul>
                            <li>Share:</li>
                            <li>
                              <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer">
                                <i className="tji-facebook"></i>
                              </a>
                            </li>
                            <li>
                              <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer">
                                <i className="tji-x-twitter"></i>
                              </a>
                            </li>
                            <li>
                              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noopener noreferrer">
                                <i className="tji-linkedin"></i>
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div style={{ color: "#888", fontSize: "0.875rem", marginTop: "1rem" }}>
                        <ViewCounter slug={blog.slug} initialViews={blog.views || 0} />
                      </div>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="col-lg-4">
                    <div className="tj-main-sidebar">
                      <div className="tj-sidebar-widget widget-search">
                        <h4 className="widget-title">Search here</h4>
                        <div className="search-box">
                          <form action="/blog" method="get">
                            <input type="search" name="search" placeholder="Search here" />
                            <button type="submit"><i className="tji-search"></i></button>
                          </form>
                        </div>
                      </div>

                      {relatedPosts.length > 0 && (
                        <div className="tj-sidebar-widget tj-recent-posts">
                          <h4 className="widget-title">Related Posts</h4>
                          <ul>
                            {relatedPosts.map((post: any) => {
                              const d = formatBlogDate(post.createdAt);
                              return (
                                <li key={post._id}>
                                  {post.image && (
                                    <div className="post-thumb">
                                      <Link href={`/blog/${post.slug}`}>
                                        <img src={post.image} alt={post.title} />
                                      </Link>
                                    </div>
                                  )}
                                  <div className="post-content">
                                    <h6 className="post-title">
                                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h6>
                                    <div className="blog-meta">
                                      <ul><li>{d.full}</li></ul>
                                    </div>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}

                      {categories.length > 0 && (
                        <div className="tj-sidebar-widget widget-categories">
                          <h4 className="widget-title">Categories</h4>
                          <ul>
                            {categories.map((cat: string) => (
                              <li key={cat}>
                                <Link href={`/blog?category=${encodeURIComponent(cat)}`}>{cat}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {allTags.length > 0 && (
                        <div className="tj-sidebar-widget widget-tag-cloud">
                          <h4 className="widget-title">Tags</h4>
                          <nav>
                            <div className="tagcloud">
                              {allTags.map((tag: string) => (
                                <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>{tag}</Link>
                              ))}
                            </div>
                          </nav>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
          <Footer />
        </div>
      </div>
      <ClientScripts />
    </>
  );
}
