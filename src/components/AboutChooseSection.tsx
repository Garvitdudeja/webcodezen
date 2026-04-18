"use client";
import Link from "next/link";
import useEqualHeight from "@/components/useEqualHeight";

const chooseItems = [
  {
    icon: "tji-idea",
    title: "AI-Native, Not Retrofitted",
    desc: "We architect systems with intelligence at the core — so agents, retrieval, and models are first-class citizens, not plugins bolted on at the end.",
    direction: "top",
  },
  {
    icon: "tji-growth",
    title: "Outcome-Driven Engineering",
    desc: "Every milestone maps to a measurable business result. We measure success in adoption, efficiency, and revenue — not story points closed.",
    direction: "bottom",
  },
  {
    icon: "tji-trophy",
    title: "Production, Not Prototype",
    desc: "Evaluation, observability, guardrails, and cost controls are designed in from day one. Our AI systems run in production, not just in demos.",
    direction: "top",
  },
  {
    icon: "tji-hand-2",
    title: "Global Builders, Real Velocity",
    desc: "A distributed team of senior engineers means we ship quickly without sacrificing quality — and we stay responsive across time zones.",
    direction: "bottom",
  },
];

export default function AboutChooseSection() {
  const gridRef = useEqualHeight<HTMLDivElement>(".choose-box");
  return (
    <section className="tj-choose-section fix section-gap">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="sec-heading">
              <span className="sub-title tj-fade-anim">[ Why Choose Us ]</span>
              <div className="sec-heading-inner">
                <h2 className="sec-title tj-split-text-1">Why Enterprises Choose WebCodeZen</h2>
                <div className="tj-fade-anim">
                  <p className="desc">Four pillars. AI-native, outcome-driven, production-grade, globally distributed. That&apos;s how we build systems that evolve in production instead of prototypes that stall.</p>
                </div>
                <div className="tj-fade-anim" data-delay="0.5">
                  <Link className="tj-primary-btn d-none d-lg-inline-flex" href="/contact-us">
                    <span className="btn-text"><span>Learn More</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row rg-30" ref={gridRef}>
          {chooseItems.map((item, index) => (
            <div key={index} className="col-xl-3 col-md-6 d-flex">
              <div className="choose-box tj-fade-anim w-100" data-delay=".3" data-duration="1" data-direction={item.direction}>
                <div className="choose-inner d-flex flex-column h-100">
                  <div className="choose-icon">
                    <i className={item.icon}></i>
                  </div>
                  <div className="choose-content">
                    <h4 className="title">{item.title}</h4>
                    <p className="desc">{item.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="d-lg-none text-center mt-40">
          <Link className="tj-primary-btn" href="/about-us">
            <span className="btn-text"><span>Learn More</span></span>
            <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
