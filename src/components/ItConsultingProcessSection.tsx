import Link from "next/link";

const steps = [
  {
    step: "01",
    title: "Discover & Architect",
    desc: "We map your goals, data, workflows, and compliance constraints — then design an AI-native architecture where intelligence lives at the core, not as a plugin.",
  },
  {
    step: "02",
    title: "Build & Integrate",
    desc: "Senior builders ship in tight iterations: core platform, AI agents, integrations, and evaluation harnesses — with observability and guardrails engineered in from day one.",
  },
  {
    step: "03",
    title: "Launch, Measure, Evolve",
    desc: "We release to production, instrument outcomes, and keep iterating. Self-evolving systems need continuous improvement — we stay engaged well past launch.",
  },
];

export default function ItConsultingProcessSection() {
  return (
    <section className="working-process-section-2 section-gap-x">
      <div className="working-process-section-2-wrap section-gap fix">
        <div className="bg-img" data-bg-image="/assets/images/process/process-2-bg.webp"></div>
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-6 col-xl-7">
              <div className="sec-heading style-2">
                <span className="sub-title tj-fade-anim"><span>//</span>How We Build</span>
                <h2 className="sec-title tj-split-text-5">
                  From Architecture to
                  <span> Autonomous Systems.</span>
                </h2>
                <div className="tj-fade-anim" data-delay="0.3">
                  <p className="desc">A tight engineering loop: architect intelligently, build iteratively, measure relentlessly. We ship systems that evolve in production — not prototypes that stall.</p>
                </div>
                <div className="tj-fade-anim" data-delay="0.5">
                  <Link className="tj-primary-btn" href="/services">
                    <span className="btn-text"><span>Explore Services</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-6 col-xl-5">
              <div className="process-wrap-2 active-wrapper tj-fade-anim" data-delay="0.3">
                <div className="process-border-2"></div>
                {steps.map((step, index) => (
                  <div key={index} className={`process-item-2 active-item${index === 0 ? " active" : ""}`}>
                    <h4 className="process-step">{step.step}</h4>
                    <div className="process-content">
                      <h5 className="title">{step.title}</h5>
                      <p className="desc">{step.desc}</p>
                    </div>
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
