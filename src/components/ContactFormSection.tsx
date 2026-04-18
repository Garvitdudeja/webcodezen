import ZohoLeadForm from "@/components/ZohoLeadForm";

export default function ContactFormSection() {
  return (
    <section className="tj-contact-section-2 section-gap-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <ZohoLeadForm />
          </div>
          <div className="col-lg-6">
            <div className="tj-fade-anim" data-delay="0.5" style={{
              minHeight: "450px",
              height: "100%",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #7C3AED 100%)",
              padding: "48px 40px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              color: "#ffffff",
              position: "relative",
              overflow: "hidden",
            }}>
              <div>
                <span style={{
                  display: "inline-block",
                  padding: "6px 14px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.15)",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  marginBottom: "24px",
                }}>
                  Global, Remote-First
                </span>
                <h3 style={{
                  fontSize: "32px",
                  fontWeight: 700,
                  lineHeight: 1.2,
                  marginBottom: "20px",
                  color: "#ffffff",
                }}>
                  A global team building AI-first systems across time zones.
                </h3>
                <p style={{ fontSize: "16px", lineHeight: 1.6, opacity: 0.9, marginBottom: 0 }}>
                  Tell us what you&apos;re building. We&apos;ll scope it, architect it, and ship it — with outcomes mapped to your business goals, not story points closed.
                </p>
              </div>
              <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", marginTop: "32px" }}>
                <div>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "#ffffff" }}>24/7</div>
                  <div style={{ fontSize: "13px", opacity: 0.85 }}>Global coverage</div>
                </div>
                <div>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "#ffffff" }}>&lt; 1 day</div>
                  <div style={{ fontSize: "13px", opacity: 0.85 }}>Response time</div>
                </div>
                <div>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "#ffffff" }}>AI-Native</div>
                  <div style={{ fontSize: "13px", opacity: 0.85 }}>By default</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
