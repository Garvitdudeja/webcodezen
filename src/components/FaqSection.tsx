import Link from "next/link";

const faqItems = [
  {
    id: "accordion-1",
    question: "What does WebCodeZen Solutions build?",
    answer: "We build four things: custom software, mobile apps, AI systems, and digital marketing programs. Every engagement is grounded in AI-native architecture, Agentic AI, and cloud-first engineering — designed to help you scale, automate, and decide in real time.",
    defaultOpen: true,
  },
  {
    id: "accordion-2",
    question: "What does \"AI-native architecture\" actually mean?",
    answer: "It means we design systems with intelligence at the core — data models, services, and interfaces built for AI from day one. Agents, retrieval, and model calls are first-class citizens, not plugins. That's how you get systems that evolve in production instead of prototypes that stall.",
  },
  {
    id: "accordion-3",
    question: "Do you build agentic AI systems?",
    answer: "Yes — agents that plan, call tools, and execute multi-step work. We design evaluation harnesses, guardrails, observability, and cost controls so agents ship to production, not just demos.",
  },
  {
    id: "accordion-4",
    question: "Can you handle regulated or sensitive data?",
    answer: "Yes. We design for HIPAA, SOC 2, and GDPR — including private model deployments, data residency, PII handling, and access controls. Compliance is designed in from architecture, not patched on at the end.",
  },
  {
    id: "accordion-5",
    question: "Do you work globally?",
    answer: "Yes. We're a distributed team working with clients across time zones. Our operating model is remote-first, so coverage is 24/7 when projects need it.",
  },
];

export default function FaqSection() {
  return (
    <section className="tj-faq-section-2 tj-faq-section-3 section-gap fix">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="faq-left">
              <div className="sec-heading">
                <span className="sub-title tj-fade-anim">[ FAQ ]</span>
                <h2 className="sec-title tj-split-text-1">Answers for Teams Going AI-First</h2>
                <div className="tj-fade-anim">
                  <Link className="tj-primary-btn" href="/contact-us">
                    <span className="btn-text"><span>Contact Us</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                  </Link>
                </div>
              </div>
              <div className="faq-contact faq-contact-2 tj-fade-anim">
                <h5 className="title">
                  Ready to build? Reach out through our contact form and we&apos;ll get back within one business day.
                </h5>
                <div className="faq-contact-item">
                  <div className="faq-contact-number-wrapper">
                    <p className="desc">Email us</p>
                    <h5 className="faq-contact-number">
                      <a href="mailto:hello@webcodezen.com">hello@webcodezen.com</a>
                    </h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="tj_accordion tj_accordion_2 tj_accordion_3" id="tjAccordion01">
              {faqItems.map((item) => (
                <div key={item.id} className={`accordion_item${item.defaultOpen ? " active" : ""} tj-fade-anim`}>
                  <button
                    className={`accordion_title${item.defaultOpen ? "" : " collapsed"}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#${item.id}`}
                    aria-expanded={item.defaultOpen ? "true" : "false"}
                  >
                    {item.question}
                  </button>
                  <div
                    id={item.id}
                    className={`collapse${item.defaultOpen ? " show" : ""}`}
                    data-bs-parent="#tjAccordion01"
                  >
                    <div className="accordion-body accordion_content">
                      {item.answer}
                    </div>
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
