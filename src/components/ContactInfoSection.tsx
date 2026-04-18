"use client";
import useEqualHeight from "@/components/useEqualHeight";

const contactItems = [
  {
    icon: "tji-location",
    title: "Where We Work",
    content: (
      <p>Global — remote first<br />Clients across North America, EMEA, and APAC</p>
    ),
    delay: "0.1",
  },
  {
    icon: "tji-envelop",
    title: "Email Us",
    content: (
      <ul className="contact-list">
        <li><a href="mailto:hello@webcodezen.com">hello@webcodezen.com</a></li>
        <li>We respond within 1 business day</li>
      </ul>
    ),
    delay: "0.3",
  },
  {
    icon: "tji-spark",
    title: "What We Build",
    content: (
      <p>Custom software, mobile apps, digital marketing, and AI development — AI-native by default</p>
    ),
    delay: "0.5",
  },
  {
    icon: "tji-calendar",
    title: "Start a Conversation",
    content: (
      <ul className="contact-list">
        <li className="active">
          <a href="#contact-form">
            Send us a project brief
          </a>
        </li>
        <li>Scoping call within one business day</li>
      </ul>
    ),
    delay: "0.7",
  },
];

export default function ContactInfoSection() {
  const gridRef = useEqualHeight<HTMLDivElement>(".contact-item");
  return (
    <div className="tj-contact-area section-gap">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="sec-heading text-center">
              <span className="sub-title tj-fade-anim">[ Get In Touch ]</span>
              <h2 className="sec-title tj-split-text-1">Let&apos;s Build Something AI-Native Together</h2>
            </div>
          </div>
        </div>
        <div className="row row-gap-4" ref={gridRef}>
          {contactItems.map((item, index) => (
            <div key={index} className="col-xl-3 col-lg-6 col-sm-6 d-flex">
              <div className="contact-item style-2 tj-fade-anim w-100" data-delay={item.delay}>
                <div className="contact-icon">
                  <i className={item.icon}></i>
                </div>
                <h3 className="contact-title">{item.title}</h3>
                {item.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
