"use client";
import { useState, useCallback } from "react";
import Link from "next/link";
import type { ServiceData } from "@/data/services";
import { services, getAdjacentServices } from "@/data/services";

interface ServiceDetailSectionProps {
  service: ServiceData;
  beforeFaq?: React.ReactNode;
}

export default function ServiceDetailSection({ service, beforeFaq }: ServiceDetailSectionProps) {
  const [openFaq, setOpenFaq] = useState<number>(1);
  const { prev, next } = getAdjacentServices(service.slug);

  const handleFaqToggle = useCallback((index: number) => {
    setOpenFaq((prev) => (prev === index ? -1 : index));
  }, []);

  return (
    <section className="tj-blog-section section-gap service-detail-section"><style>{`@media (max-width: 991px){.service-detail-section{padding-top:20px;}}`}</style>
      <div className="container">
        {(service.slug.startsWith("zoho") || service.slug === "catalyst-by-zoho-cloud-computing-services") && (
          <div className="d-lg-none" style={{ textAlign: "center", marginBottom: 30 }}>
            {service.freeTrialUrl ? (
              <a
                href={service.freeTrialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Sign up for ${service.shortTitle} via Zoho Advanced Partner`}
              >
                <img
                  src="/assets/images/logo/zohoPartner.png"
                  alt="Zoho Advanced Partner"
                  style={{ maxWidth: "260px", width: "100%", height: "auto" }}
                />
              </a>
            ) : (
              <img
                src="/assets/images/logo/zohoPartner.png"
                alt="Zoho Advanced Partner"
                style={{ maxWidth: "260px", width: "100%", height: "auto" }}
              />
            )}
          </div>
        )}
        <div className="row row-gap-5">
          {/* Left Content */}
          <div className="col-lg-8">
            <div className="post-details-wrapper">
              <div className="blog-images">
                <img src={service.image} alt={service.shortTitle} />
              </div>
              <h2 className="title">{service.title}</h2>
              <div className="blog-text">
                {service.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}

                <ul className="tj_list">
                  {service.checklist.map((item, i) => (
                    <li key={i}><i className="tji-check-4"></i>{item}</li>
                  ))}
                </ul>

                {service.freeTrialUrl && (
                  <div style={{ margin: "30px 0" }}>
                    <a
                      className="tj-primary-btn"
                      href={service.freeTrialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="btn-text">
                        <span>Claim Your Free Trial</span>
                      </span>
                      <span className="btn-icon">
                        <i className="tji-arrow-right-2"></i>
                      </span>
                    </a>
                  </div>
                )}

                <div className="images-wrap">
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="image-box">
                        <img src={service.secondaryImages[0]} alt={service.shortTitle} />
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="image-box">
                        <img src={service.secondaryImages[1]} alt={service.shortTitle} />
                      </div>
                    </div>
                  </div>
                </div>

                <h3 className="mt-4">{service.benefitsHeading}</h3>
                <p>
                  We deliver measurable outcomes tailored to your business. Here&apos;s what you can expect
                  when you work with WebCodeZen Solutions on {service.shortTitle.toLowerCase()}.
                </p>
                <div className="details-content-box">
                  {service.benefits.map((benefit, i) => (
                    <div className="service-details-item" key={i}>
                      <div className="service-number">
                        <span className="number">{benefit.number}</span>
                        <h6 className="title">{benefit.title}</h6>
                        <div className="desc">
                          <p>{benefit.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {beforeFaq}

                <h3>Frequently Asked Questions</h3>
                <div className="tj_accordion tj_accordion_2 tj_accordion_4" id="tjAccordion01">
                  {service.faqs.map((faq, i) => (
                    <div className={`accordion_item${openFaq === i ? " active" : ""}`} key={i}>
                      <button
                        className={`accordion_title${openFaq === i ? "" : " collapsed"}`}
                        type="button"
                        onClick={() => handleFaqToggle(i)}
                        aria-expanded={openFaq === i}
                      >
                        {faq.question}
                      </button>
                      {openFaq === i && (
                        <div className="accordion-body accordion_content">
                          {faq.answer.split(/(https?:\/\/[^\s,)]+)/g).map((part, pi) =>
                            /^https?:\/\//.test(part) ? (
                              <a key={pi} href={part} target="_blank" rel="noopener noreferrer" style={{ color: "#0f0f0f", textDecoration: "underline", fontWeight: 700, background: "rgba(255,255,255,0.85)", padding: "1px 4px", borderRadius: 3 }}>
                                {part}
                              </a>
                            ) : (
                              part
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Post Navigation */}
              <div className="tj-post__navigation mb-0">
                <div className="tj-nav__post previous">
                  <div className="tj-nav-post__nav prev_post">
                    {prev && (
                      <Link href={`/${prev.slug}`}>
                        <span><i className="tji-arrow-left-5"></i></span>Previous
                      </Link>
                    )}
                  </div>
                </div>
                <div className="tj-nav-post__grid">
                  <Link href="/services"><i className="tji-window"></i></Link>
                </div>
                <div className="tj-nav__post next">
                  <div className="tj-nav-post__nav next_post">
                    {next && (
                      <Link href={`/${next.slug}`}>
                        Next<span><i className="tji-arrow-right-5"></i></span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-lg-4">
            <div className="tj-main-sidebar">
              {(service.slug.startsWith("zoho") || service.slug === "catalyst-by-zoho-cloud-computing-services") && (
                <div className="tj-sidebar-widget zoho-partner-widget d-none d-lg-block" style={{ textAlign: "center" }}>
                  {service.freeTrialUrl ? (
                    <a
                      href={service.freeTrialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Sign up for ${service.shortTitle} via Zoho Advanced Partner`}
                    >
                      <img
                        src="/assets/images/logo/zohoPartner.png"
                        alt="Zoho Advanced Partner"
                        style={{ maxWidth: "100%", height: "auto" }}
                      />
                    </a>
                  ) : (
                    <img
                      src="/assets/images/logo/zohoPartner.png"
                      alt="Zoho Advanced Partner"
                      style={{ maxWidth: "100%", height: "auto" }}
                    />
                  )}
                </div>
              )}
              <div className="tj-sidebar-widget service-categories">
                <h4 className="widget-title">More Services</h4>
                <ul>
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        className={s.slug === service.slug ? "active" : ""}
                        href={`/${s.slug}`}
                      >
                        {s.shortTitle}
                        <span className="icon"><i className="tji-arrow-right-5"></i></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tj-sidebar-widget widget-feature-item">
                <div className="feature-box">
                  <div className="feature-content">
                    <h2 className="title">Let&apos;s Build</h2>
                    <span>Something Great.</span>
                    <a className="read-more feature-contact" href="mailto:hello@webcodezen.com">
                      <i className="tji-envelop"></i>
                      <span>hello@webcodezen.com</span>
                    </a>
                  </div>
                  <div className="feature-images">
                    <img src="/assets/images/services/h7-service-5.webp" alt="Contact Us" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
