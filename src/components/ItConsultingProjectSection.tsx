import Link from "next/link";

const projects = [
  {
    img: "/assets/images/project/project-3.webp",
    category: "AI",
    title: "Agentic AI Platforms",
    desc: "We design and ship agentic systems that plan, call tools, and execute multi-step workflows — with evaluation, observability, and guardrails built in.",
    href: "/ai-development",
  },
  {
    img: "/assets/images/project/project-2.webp",
    category: "Mobile",
    title: "AI-Integrated Mobile Apps",
    desc: "Native and cross-platform apps with embedded AI — on-device inference, LLM integrations, and compliance-ready data flows for regulated industries.",
    href: "/mobile-app-development",
  },
  {
    img: "/assets/images/project/project-4.webp",
    category: "Software",
    title: "Custom AI-Native Platforms",
    desc: "Enterprise platforms built around AI-native architecture — from greenfield SaaS to legacy modernization into self-evolving systems.",
    href: "/custom-software-development",
  },
];

export default function ItConsultingProjectSection() {
  return (
    <section className="tj-project-section-2 section-gap tj-sticky-container">
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="sec-heading style-2 tj-sticky-item">
              <span className="sub-title tj-fade-anim"><span>//</span>What We Build</span>
              <h2 className="sec-title tj-split-text-5">
                Autonomous Systems That Deliver Real <span>Impact.</span>
              </h2>
              <div className="tj-fade-anim" data-delay="0.3">
                <p className="desc">AI-first platforms engineered for scale, compliance, and measurable outcomes.</p>
              </div>
              <div className="tj-fade-anim" data-delay="0.5">
                <Link className="tj-primary-btn" href="/services">
                  <span className="btn-text"><span>See Services</span></span>
                  <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="project-wrapper project-wrapper-2">
              {projects.map((project, index) => (
                <div key={index} className="project-item tj-fade-anim">
                  <div className="project-img img-reveal-2">
                    <Link href={project.href}>
                      <img src={project.img} alt={project.title} />
                    </Link>
                  </div>
                  <div className="project-content">
                    <div className="content-inner">
                      <span className="categories"><Link href={project.href}>{project.category}</Link></span>
                      <h3 className="title"><Link href={project.href}>{project.title}</Link></h3>
                      <p className="desc">{project.desc}</p>
                    </div>
                    <Link className="tj-icon-btn" href={project.href}>
                      <i className="tji-arrow-right-3"></i>
                    </Link>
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
