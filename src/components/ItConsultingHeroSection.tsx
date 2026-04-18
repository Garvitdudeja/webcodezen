import Link from "next/link";

export default function ItConsultingHeroSection() {
  return (
    <section className="tj-banner-section tj-banner-section-2 fix">
      <div className="hero-bg" data-bg-image="/assets/images/hero/h2-hero-bg.webp"></div>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="banner-content">
              <h1 className="banner-title tj-split-text-5">
                AI-Powered, Compliance-Driven Digital Transformation Built on
                <span> AI-Native Architecture.</span>
              </h1>
              <div className="btn-area">
                <div className="desc tj-fade-anim"><span className="mr-0 pr-0">*</span>WebCodeZen Solutions designs and deploys autonomous, outcome-driven platforms across web, mobile, and enterprise ecosystems — helping businesses scale, automate, and make real-time intelligent decisions.</div>
                <div className="tj-fade-anim" data-delay=".5">
                  <Link className="tj-primary-btn" href="/contact-us">
                    <span className="btn-text"><span>Get a Consultation</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="banner-img-area tj-fade-anim">
        <div className="banner-img">
          <img src="/assets/images/hero/h2-hero-banner.webp" alt="WebCodeZen Solutions — AI-native digital transformation" />
          <div className="circle-text-wrap award-circle" data-bg-image="/assets/images/about/award-circle-bg.webp">
            <span className="circle-text" data-bg-image="/assets/images/about/award-circle-text.png"></span>
            <span className="circle-icon"><span><i className="tji-award"></i></span></span>
          </div>
        </div>
      </div>
      <div className="banner-scroll tj-fade-anim" data-delay="1" data-direction="top">
        <a href="#client" className="scroll-down">
          <span className="text">Scroll Down</span>
          <span className="icon"><i className="tji-arrow-down-2"></i></span>
        </a>
      </div>
    </section>
  );
}
