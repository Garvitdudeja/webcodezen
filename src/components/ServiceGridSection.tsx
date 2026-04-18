"use client";
import Link from "next/link";
import { services } from "@/data/services";
import useEqualHeight from "@/components/useEqualHeight";

export default function ServiceGridSection() {
  const gridRef = useEqualHeight<HTMLDivElement>(".service-item-2");
  return (
    <section className="tj-service-section section-gap">
      <div className="container">
        <div className="row rg-30" ref={gridRef}>
          {services.map((service, index) => (
            <div key={service.slug} className="col-xl-4 col-md-6 d-flex">
              <div className="service-item service-item-2 tj-fade-anim w-100" data-delay={`${0.1 + (index % 3) * 0.2}`}>
                <div className="service-inner d-flex flex-column h-100">
                  <div className="service-icon">
                    <i className={service.icon}></i>
                  </div>
                  <div className="service-content">
                    <h4 className="title">
                      <Link href={`/${service.slug}`}>{service.shortTitle}</Link>
                    </h4>
                    <p className="desc">{service.intro[0].slice(0, 140)}...</p>
                    <Link className="tj-text-btn" href={`/${service.slug}`}>
                      <span className="btn-inner">
                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                        <span className="btn-text"><span>Learn More</span></span>
                        <span className="btn-icon"><span><i className="tji-arrow-right-4"></i></span></span>
                      </span>
                    </Link>
                  </div>
                </div>
                <span className="item-count">{String(index + 1).padStart(2, "0")}.</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
