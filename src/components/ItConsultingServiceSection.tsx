"use client";
import Link from "next/link";
import useEqualHeight from "@/components/useEqualHeight";

const services = [
  {
    icon: "tji-development",
    title: "Custom Software Development",
    desc: "Bespoke web and enterprise applications built on AI-native architecture — designed to scale, integrate, and evolve as your business grows.",
    count: "01.",
    href: "/custom-software-development",
  },
  {
    icon: "tji-computer",
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile apps engineered for performance, AI-integrated experiences, and compliance-ready from day one.",
    count: "02.",
    href: "/mobile-app-development",
  },
  {
    icon: "tji-growth",
    title: "Digital Marketing",
    desc: "Performance-driven SEO, content, paid media, and marketing automation — backed by engineering-grade analytics that actually measure pipeline.",
    count: "03.",
    href: "/digital-marketing",
  },
  {
    icon: "tji-cloud",
    title: "AI Development",
    desc: "Agentic AI systems, LLM integrations, RAG platforms, and production-grade autonomous workflows — built to ship and measured by outcomes.",
    count: "04.",
    href: "/ai-development",
  },
];

export default function ItConsultingServiceSection() {
  const gridRef = useEqualHeight<HTMLDivElement>(".service-item-2");
  return (
    <section className="tj-service-section section-gap">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="sec-heading style-2">
              <span className="sub-title tj-fade-anim"><span>//</span>What We Build</span>
              <div className="sec-heading-inner">
                <h2 className="sec-title tj-split-text-5">
                  AI-Native Software, Mobile, Marketing, <span>&amp; Agentic AI.</span>
                </h2>
                <div className="tj-fade-anim d-lg-inline-flex d-none" data-delay="0.1">
                  <Link className="tj-primary-btn mt-20" href="/services">
                    <span className="btn-text"><span>Explore Services</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row rg-30" ref={gridRef}>
          {services.map((service, index) => (
            <div key={index} className="col-xl-4 col-md-6 d-flex">
              <div className="service-item service-item-2 tj-fade-anim w-100" data-delay={`${0.1 + (index % 3) * 0.2}`}>
                <div className="service-inner d-flex flex-column h-100">
                  <div className="service-icon">
                    <i className={service.icon}></i>
                  </div>
                  <div className="service-content">
                    <h4 className="title"><Link href={service.href}>{service.title}</Link></h4>
                    <p className="desc">{service.desc}</p>
                    <Link className="tj-text-btn" href={service.href}>
                      <span className="btn-inner">
                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                        <span className="btn-text"><span>Learn More</span></span>
                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                      </span>
                    </Link>
                  </div>
                </div>
                <span className="item-count">{service.count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
