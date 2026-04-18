import type { Metadata } from "next";
import Link from "next/link";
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

export const metadata: Metadata = {
  title: "Blog | WebCodeZen Solutions",
  description:
    "Field notes on AI-native architecture, Agentic AI, custom software, mobile development, and digital marketing — from the WebCodeZen team.",
  keywords: [
    "AI-native architecture",
    "agentic AI",
    "custom software blog",
    "mobile app development",
    "digital marketing insights",
    "WebCodeZen",
  ],
  alternates: { canonical: "https://www.webcodezen.com/blog" },
  openGraph: {
    title: "Blog | WebCodeZen Solutions",
    description:
      "Field notes on AI-native architecture, Agentic AI, custom software, mobile development, and digital marketing.",
    url: "https://www.webcodezen.com/blog",
    type: "website",
  },
};

interface Props {
  searchParams: Promise<{ page?: string; category?: string; tag?: string; search?: string; sort?: string }>;
}

export default async function BlogPage({ searchParams }: Props) {
  const sp = await searchParams;
  const page = parseInt(sp.page || "1");
  const limit = 6;

  await connectDB();

  const filter: Record<string, any> = { published: true };
  if (sp.category) filter.category = sp.category;
  if (sp.tag) filter.tags = sp.tag;
  if (sp.search) {
    filter.$or = [
      { title: { $regex: sp.search, $options: "i" } },
      { excerpt: { $regex: sp.search, $options: "i" } },
    ];
  }

  let sortOption: Record<string, 1 | -1> = { createdAt: -1 };
  if (sp.sort === "oldest") sortOption = { createdAt: 1 };
  if (sp.sort === "popular") sortOption = { views: -1 };

  const skip = (page - 1) * limit;
  const [blogs, total, categories, allTags] = await Promise.all([
    Blog.find(filter).sort(sortOption).skip(skip).limit(limit).lean(),
    Blog.countDocuments(filter),
    Blog.distinct("category", { published: true }),
    Blog.distinct("tags", { published: true }),
  ]);

  const totalPages = Math.ceil(total / limit);
  const recentPosts = await Blog.find({ published: true })
    .sort({ createdAt: -1 })
    .limit(3)
    .lean();

  function buildQuery(overrides: Record<string, string>) {
    const params = new URLSearchParams();
    if (sp.category) params.set("category", sp.category);
    if (sp.tag) params.set("tag", sp.tag);
    if (sp.search) params.set("search", sp.search);
    if (sp.sort) params.set("sort", sp.sort);
    Object.entries(overrides).forEach(([k, v]) => {
      if (v) params.set(k, v);
      else params.delete(k);
    });
    const qs = params.toString();
    return `/blog${qs ? `?${qs}` : ""}`;
  }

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
              title="Blog"
              breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Blog" },
              ]}
            />

            <section className="tj-blog-section section-gap">
              <div className="container">
                <div className="row row-gap-5">
                  <div className="col-lg-8">
                    <div className="blog-post-wrapper">
                      {blogs.length === 0 && (
                        <div style={{ textAlign: "center", padding: "3rem 0" }}>
                          <p style={{ color: "#aaa", marginBottom: "1rem" }}>No blog posts found.</p>
                          {(sp.search || sp.category || sp.tag) && (
                            <Link className="tj-primary-btn" href="/blog">
                              <span className="btn-text"><span>Clear Filters</span></span>
                              <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                            </Link>
                          )}
                        </div>
                      )}
                      {blogs.map((post: any) => {
                        const date = formatBlogDate(post.createdAt);
                        return (
                          <article key={post._id} className="blog-item tj-fade-anim">
                            {post.image && (
                              <div className="blog-thumb">
                                <Link href={`/blog/${post.slug}`}>
                                  <img src={post.image} alt={post.title} />
                                </Link>
                                <div className="blog-date">
                                  <span className="date">{date.day}</span>
                                  <span className="month">{date.month}</span>
                                </div>
                              </div>
                            )}
                            <div className="blog-content">
                              <div className="blog-meta">
                                <span className="categories">
                                  <Link href={buildQuery({ category: post.category, page: "" })}>{post.category}</Link>
                                </span>
                                <span>By <Link href="/about-us">{post.author}</Link></span>
                                {post.readingTime && (
                                  <span>{post.readingTime} min read</span>
                                )}
                              </div>
                              <h3 className="title">
                                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                              </h3>
                              <p className="desc">{post.excerpt}</p>
                              <Link className="tj-primary-btn" href={`/blog/${post.slug}`}>
                                <span className="btn-text"><span>Read More</span></span>
                                <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                              </Link>
                            </div>
                          </article>
                        );
                      })}

                      {totalPages > 1 && (
                        <div className="tj-pagination d-flex">
                          <ul>
                            {page > 1 && (
                              <li>
                                <Link className="page-numbers" href={buildQuery({ page: String(page - 1) })}>
                                  <i className="tji-arrow-left-2"></i>
                                </Link>
                              </li>
                            )}
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                              <li key={p}>
                                {p === page ? (
                                  <span aria-current="page" className="page-numbers current">{p}</span>
                                ) : (
                                  <Link className="page-numbers" href={buildQuery({ page: String(p) })}>{p}</Link>
                                )}
                              </li>
                            ))}
                            {page < totalPages && (
                              <li>
                                <Link className="next page-numbers" href={buildQuery({ page: String(page + 1) })}>
                                  <i className="tji-arrow-right-2"></i>
                                </Link>
                              </li>
                            )}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="col-lg-4">
                    <div className="tj-main-sidebar">
                      <div className="tj-sidebar-widget widget-search tj-fade-anim">
                        <h4 className="widget-title">Search here</h4>
                        <div className="search-box">
                          <form action="/blog" method="get">
                            <input type="search" name="search" placeholder="Search here" defaultValue={sp.search || ""} />
                            <button type="submit"><i className="tji-search"></i></button>
                          </form>
                        </div>
                      </div>

                      {recentPosts.length > 0 && (
                        <div className="tj-sidebar-widget tj-recent-posts tj-fade-anim">
                          <h4 className="widget-title">Recent Posts</h4>
                          <ul>
                            {recentPosts.map((post: any) => {
                              const date = formatBlogDate(post.createdAt);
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
                                      <ul><li>{date.full}</li></ul>
                                    </div>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}

                      {categories.length > 0 && (
                        <div className="tj-sidebar-widget widget-categories tj-fade-anim">
                          <h4 className="widget-title">Categories</h4>
                          <ul>
                            {categories.map((cat: string) => (
                              <li key={cat}>
                                <Link href={buildQuery({ category: cat, page: "" })}>{cat}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {allTags.length > 0 && (
                        <div className="tj-sidebar-widget widget-tag-cloud tj-fade-anim">
                          <h4 className="widget-title">Tags</h4>
                          <nav>
                            <div className="tagcloud">
                              {allTags.map((tag: string) => (
                                <Link key={tag} href={buildQuery({ tag, page: "" })}>{tag}</Link>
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
