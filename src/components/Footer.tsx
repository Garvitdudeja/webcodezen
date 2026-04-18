import Link from "next/link";


export default function Footer() {
  return (
    <footer className="tj-footer-section footer-5 footer-7 section-gap-x">
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="footer-cta">
              <div className="footer-cta-content">
                <h2 className="title tj-fade-anim" data-delay="0.3" data-direction="left" data-offset="200">
                  Ready for AI-powered <span>digital transformation?</span>
                </h2>
                <div className="subscribe_form tj-fade-anim" data-delay="0.3" data-direction="right" data-offset="200">
                  <form action="#">
                    <input type="email" name="email" placeholder="Enter your email..." />
                    <button type="submit">
                      <i className="tji-bell-2"></i>
                    </button>
                  </form>
                  <label htmlFor="agree">
                    <input id="agree" type="checkbox" />
                    Agree to our <a href="#">Terms &amp; Conditions</a>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-main-area">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className="footer_widget_wrapper">
                <div className="footer-widget footer-col-1">
                  <div className="footer-logo">
                    <Link href="/">
                      <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: "22px", background: "linear-gradient(90deg, #2563EB 0%, #7C3AED 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>WebCodeZen</span>
                    </Link>
                  </div>
                  <div className="footer-text">
                    <p>AI-powered, customized, and compliance-driven digital transformation — built on AI-native architecture, Agentic AI, and cloud-first engineering.</p>
                  </div>
                  <ul className="footer_socials">
                    <li><a href="#" target="_blank" rel="noopener noreferrer"><i className="tji-instagram"></i></a></li>
                    <li><a href="#" target="_blank" rel="noopener noreferrer"><i className="tji-facebook"></i></a></li>
                    <li><a href="#" target="_blank" rel="noopener noreferrer"><i className="tji-linkedin"></i></a></li>
                    <li><a href="#" target="_blank" rel="noopener noreferrer"><i className="tji-youtube"></i></a></li>
                  </ul>
                </div>
                <div className="footer-widget widget-nav-menu">
                  <h5 className="title">Quick Links</h5>
                  <ul>
                    <li><Link href="/about-us"><span>About</span></Link></li>
                    <li><Link href="/services"><span>Services</span></Link></li>
                    <li><Link href="/blog"><span>Blog</span></Link></li>
                    <li><Link href="/contact-us"><span>Contact</span></Link></li>
                  </ul>
                </div>
                <div className="footer-widget widget-nav-menu">
                  <h5 className="title">Services</h5>
                  <ul>
                    <li><Link href="/custom-software-development"><span>Custom Software</span></Link></li>
                    <li><Link href="/mobile-app-development"><span>Mobile Apps</span></Link></li>
                    <li><Link href="/digital-marketing"><span>Digital Marketing</span></Link></li>
                    <li><Link href="/ai-development"><span>AI Development</span></Link></li>
                  </ul>
                </div>
                <div className="footer-widget widget-contact">
                  <h5 className="title">Contact</h5>
                  <div className="footer-contact-info">
                    <div className="contact-item">
                      <span>Global — remote first</span>
                    </div>
                    <div className="contact-item">
                      <a href="mailto:hello@webcodezen.com">E: hello@webcodezen.com</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer_bottom_area">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className="footer_bottom_content row-gap-3 column-gap-5 column-gap-lg-3 d-flex flex-column flex-lg-row flex-wrap align-items-center justify-content-center justify-content-lg-between">
                <div className="copyright-text">
                  <p>WebCodeZen Solutions &copy; <span>2026</span>. All rights reserved.</p>
                </div>
                <div className="copyright-menu">
                  <ul>
                    <li><Link href="/contact-us">Privacy Policy</Link></li>
                    <li><Link href="/contact-us">Terms &amp; Conditions</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
