"use client";
import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

const testimonials = [
  {
    name: "Mark D.",
    designation: "Chief Technology Officer",
    img: "/assets/images/testimonial/man1.jpg",
    text: "WebCodeZen rebuilt our platform on AI-native architecture and shipped agentic workflows that now handle 70% of our back-office operations. Evaluation harness, observability, guardrails — all engineered in. The team treated AI as an engineering discipline, not a demo.",
  },
  {
    name: "Kevin L.",
    designation: "VP Product",
    img: "/assets/images/testimonial/man3.jpg",
    text: "Our mobile app needed AI features across the core user flow, not as a bolted-on tab. WebCodeZen shipped on-device inference for sensitive data and cloud LLM calls where it made sense — with a compliance review that passed on the first pass.",
  },
  {
    name: "Lisa M.",
    designation: "Head of Digital Marketing",
    img: "/assets/images/testimonial/woman2.jpg",
    text: "Engineering-grade attribution finally showed us what was working. The team rebuilt our content and paid programs around real pipeline data — and used AI to move faster without losing brand voice. Payback period beat our target by a full quarter.",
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

export default function AboutTestimonialSection() {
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
      autoplay: { delay: 5000, disableOnInteraction: false },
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
              <span className="sub-title tj-fade-anim">
                <span>//</span>Client Voices
              </span>
              <h2 className="sec-title tj-split-text-5">
                Production-Grade AI, Real <span>Business Outcomes.</span>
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
