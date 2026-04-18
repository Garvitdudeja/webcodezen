import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";
import HamburgerMenu from "@/components/HamburgerMenu";
import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";

export default function BlogLoading() {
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
            <PageHeader title="Blog" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
            <section className="tj-blog-section section-gap">
              <div className="container">
                <div className="row row-gap-5">
                  <div className="col-lg-8">
                    <div className="blog-post-wrapper">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} style={{ marginBottom: "2rem" }}>
                          <div style={{ height: "250px", background: "#1a1a2e", borderRadius: "12px", marginBottom: "1rem", animation: "pulse 1.5s infinite" }} />
                          <div style={{ height: "20px", width: "60%", background: "#1a1a2e", borderRadius: "4px", marginBottom: "0.5rem", animation: "pulse 1.5s infinite" }} />
                          <div style={{ height: "16px", width: "90%", background: "#1a1a2e", borderRadius: "4px", animation: "pulse 1.5s infinite" }} />
                        </div>
                      ))}
                      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
                    </div>
                  </div>
                  <div className="col-lg-4" />
                </div>
              </div>
            </section>
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
