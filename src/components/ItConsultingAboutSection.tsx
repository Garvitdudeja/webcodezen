import Link from "next/link";
import { HiOutlineGlobeAlt, HiOutlineSparkles } from "react-icons/hi2";

const stats: { icon: string | React.ReactNode; counter: string; suffix: string; label: string }[] = [
  { icon: "tji-trophy", counter: "100", suffix: "%", label: "AI-Native by Design" },
  { icon: "tji-hand", counter: "24", suffix: "/7", label: "Global Coverage" },
  { icon: <HiOutlineSparkles size={60} />, counter: "4", suffix: " pillars", label: "Services That Compound" },
  { icon: <HiOutlineGlobeAlt size={60} />, counter: "1", suffix: " team", label: "Global Builders" },
];

export default function ItConsultingAboutSection() {
  return (
    <section className="tj-about-section tj-about-section-2 section-gap-x">
      <div className="container tj-about-container">
        <div className="row">
          <div className="col-lg-6 col-xxl-7 order-lg-1 order-2">
            <div className="about-left">
              <div className="about-img">
                <div className="img-reveal-1">
                  <img src="/assets/images/about/h2-about-banner.webp" alt="About WebCodeZen Solutions" />
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-xxl-5 order-lg-2 order-1">
            <div className="about-content-area fix">
              <div className="sec-heading style-2">
                <span className="sub-title tj-fade-anim"><span>//</span>About WebCodeZen</span>
                <h2 className="sec-title tj-split-text-5">
                  From Traditional Software to
                  <span> AI-First, Self-Evolving Systems.</span>
                </h2>
              </div>
              <div className="about-bottom">
                <div className="about-features-wrap tj-fade-anim" data-delay="0.5">
                  <div className="about-features">
                    <div className="about-features-item">
                      <h4 className="title">Our Mission</h4>
                      <p className="desc">Enable enterprises to transition from traditional software to AI-first, self-evolving systems — combining intelligent automation, data, and modern digital engineering to create measurable business impact.</p>
                    </div>
                    <div className="about-features-item">
                      <h4 className="title">Our Vision</h4>
                      <p className="desc">A world where every business operates on autonomous, outcome-driven platforms — moving faster, operating smarter, and staying ahead in a rapidly transforming digital world.</p>
                    </div>
                  </div>
                  <div className="tj-fade-anim" data-delay="0.3">
                    <Link className="tj-primary-btn style-2 style-3 mt-15" href="/about-us">
                      <span className="btn-text"><span>Learn More</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="tj-countup-section-2 section-gap-bottom pt-90">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="about-funfact funfact-3 tj-fade-anim">
                {stats.map((stat, index) => (
                  <div key={index} className="countup-item">
                    <div className="countup-icon">
                      {typeof stat.icon === "string" ? <i className={stat.icon}></i> : stat.icon}
                    </div>
                    <div className="inline-content">
                      <span className="counter">{stat.counter}</span>
                      <span className="count-plus">{stat.suffix}</span>
                    </div>
                    <span className="count-text">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
