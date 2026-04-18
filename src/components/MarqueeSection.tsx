const marqueeItems = [
  "AI Development",
  "Agentic AI",
  "Custom Software",
  "Mobile Apps",
  "Digital Marketing",
  "Cloud-First",
];

function MarqueeSliderWrapper() {
  return (
    <div className="marquee-slider-wrapper">
      {marqueeItems.map((text, index) => (
        <div key={index} className="marquee-item-3">
          <span className="marquee-icon">
            <i className="tji-marquee"></i>
          </span>
          <h3 className="marquee-text">{text}</h3>
        </div>
      ))}
    </div>
  );
}

export default function MarqueeSection() {
  return (
    <section className="h4-marquee-section fix">
      <div className="container-fluid gx-0">
        <div className="row">
          <div className="col">
            <div className="marquee-slider-2 rounded-0">
              <MarqueeSliderWrapper />
              <MarqueeSliderWrapper />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
