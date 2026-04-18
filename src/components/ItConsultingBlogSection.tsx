import Link from "next/link";

const posts = [
  {
    img: "/assets/images/blog/blog-1.webp",
    category: "AI",
    author: "WebCodeZen",
    title: "Agentic AI: What Actually Ships to Production",
    excerpt: "Evaluation, observability, guardrails — the engineering discipline that separates live AI systems from demos that stall.",
    style: "primary",
  },
  {
    img: "/assets/images/blog/blog-2.webp",
    category: "Architecture",
    author: "WebCodeZen",
    title: "Designing AI-Native Systems From Day One",
    excerpt: "",
    style: "text",
  },
  {
    img: "/assets/images/blog/blog-3.webp",
    category: "Mobile",
    author: "WebCodeZen",
    title: "AI-Integrated Mobile Apps Without the Compliance Scramble",
    excerpt: "",
    style: "text",
  },
];

export default function ItConsultingBlogSection() {
  return (
    <section className="tj-blog-section section-gap fix">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="sec-heading style-2 sec-heading-centered">
              <span className="sub-title tj-fade-anim"><span>//</span>From the Blog</span>
              <h2 className="sec-title tj-split-text-5">
                Field Notes on AI, Architecture, <span>and Shipping.</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col">
            <div className="tj_blog_wrap tj_blog_wrap_2">
              {posts.map((post, index) => (
                <div key={index} className="blog-item tj-fade-anim" data-delay={`${0.3 + index * 0.1}`}>
                  <div className="blog-thumb img-reveal-2">
                    <Link href="/blog">
                      <img src={post.img} alt={post.title} />
                    </Link>
                  </div>
                  <div className="blog-content">
                    <div className="blog-meta">
                      <span className="categories"><Link href="/blog">{post.category}</Link></span>
                      <span>By <Link href="/blog">{post.author}</Link></span>
                    </div>
                    <h4 className="title">
                      <Link href="/blog">{post.title}</Link>
                    </h4>
                    {post.excerpt && (
                      <div className="excerpt">{post.excerpt}</div>
                    )}
                    {post.style === "primary" ? (
                      <Link className="tj-primary-btn" href="/blog">
                        <span className="btn-text"><span>Read More</span></span>
                        <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                      </Link>
                    ) : (
                      <Link className="tj-text-btn" href="/blog">
                        <span className="btn-inner">
                          <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                          <span className="btn-text"><span>Read More</span></span>
                          <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                        </span>
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
