"use client";
import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

const testimonials = [
  {
    img: "/assets/images/testimonial/woman1.jpg",
    name: "Sarah T.",
    designation: "VP of Engineering",
    text: "WebCodeZen took our prototype and built it into a production-grade platform with AI-native architecture from day one. Agents, evaluation harness, observability — all designed in. We shipped to enterprise customers four months ahead of plan.",
  },
  {
    img: "/assets/images/testimonial/woman2.jpg",
    name: "Lisa M.",
    designation: "Head of Product",
    text: "They rebuilt our mobile experience with AI integrated directly into the core user flows — not as a bolted-on tab. App Store rating jumped, retention improved, and the compliance review passed on the first pass.",
  },
  {
    img: "/assets/images/testimonial/man2.jpg",
    name: "Chris P.",
    designation: "Chief Operating Officer",
    text: "Agentic AI that actually works in production. Our operations agents handle triage, updates, and routing across three systems without human intervention. WebCodeZen shipped something most teams only demo.",
  },
];

function StarRatings() {
  return (
    <div className="star-ratings">
      <div className="fill-ratings" style={{ width: "90%" }}>
        <span>★★★★★</span>
      </div>
      <div className="empty-ratings">
        <span>★★★★★</span>
      </div>
    </div>
  );
}

export default function ItConsultingTestimonialSection() {
  const swiperRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const paginationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!swiperRef.current) return;
    const swiper = new Swiper(swiperRef.current, {
      modules: [Pagination, Navigation, Autoplay],
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: { delay: 4000, disableOnInteraction: false },
      pagination: {
        el: paginationRef.current,
        clickable: true,
      },
      navigation: {
        nextEl: nextRef.current,
        prevEl: prevRef.current,
      },
      breakpoints: {
        768: { slidesPerView: 2 },
      },
    });
    return () => swiper.destroy();
  }, []);

  return (
    <section className="tj-testimonial-section-2 section-gap overflow-hidden section-separator">
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="sec-heading style-2 sec-heading-centered">
              <span className="sub-title tj-fade-anim"><span>//</span>What Clients Say</span>
              <h2 className="sec-title tj-split-text-5">
                AI-First Systems That Deliver <span>Real Outcomes.</span>
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="testimonial-wrapper testimonial-wrapper-2 tj-fade-anim" data-delay="0.5">
              <div className="testimonial_slider_2 swiper swiper-container" ref={swiperRef}>
                <div className="swiper-wrapper">
                  {testimonials.map((t, index) => (
                    <div key={index} className="swiper-slide">
                      <div className="testimonial_item_3">
                        <div className="testimonial_header">
                          <ul className="author_avatar_wrapper">
                            <li>
                              <i className="tji-quote"></i>
                            </li>
                            <li className="author_avatar">
                              <img src={t.img} alt={t.name} />
                            </li>
                          </ul>
                          <StarRatings />
                        </div>
                        <div className="testimonial_content">
                          <div className="desc">
                            <p>{t.text}</p>
                          </div>
                          <div className="author_info">
                            <h5 className="name">{t.name}</h5>
                            <span className="designation">{t.designation}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="swiper-pagination-area" ref={paginationRef}></div>
              </div>
              <div className="testimonial-navigation d-none d-md-inline-flex">
                <div className="slider-prev" ref={prevRef} role="button" style={{ cursor: "pointer" }}>
                  <span className="anim-icon">
                    <i className="tji-arrow-left-3"></i>
                    <i className="tji-arrow-left-3"></i>
                  </span>
                </div>
                <div className="slider-next" ref={nextRef} role="button" style={{ cursor: "pointer" }}>
                  <span className="anim-icon">
                    <i className="tji-arrow-right-3"></i>
                    <i className="tji-arrow-right-3"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
