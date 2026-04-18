import Link from "next/link";
import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";
import HamburgerMenu from "@/components/HamburgerMenu";
import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";
import ClientScripts from "@/components/ClientScripts";

export default function BlogNotFound() {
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
            <PageHeader title="Not Found" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: "Not Found" }]} />
            <section className="section-gap">
              <div className="container">
                <div className="row">
                  <div className="col-12 text-center">
                    <h2 style={{ marginBottom: "1rem" }}>Blog Post Not Found</h2>
                    <p style={{ color: "#aaa", marginBottom: "2rem" }}>The post you're looking for doesn't exist or has been removed.</p>
                    <Link className="tj-primary-btn" href="/blog">
                      <span className="btn-text"><span>Back to Blog</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                    </Link>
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
