import Link from "next/link";
import type { ServiceData } from "@/data/services";

interface ServiceHeroProps {
  service: ServiceData;
}

export default function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className="service-hero">
      <style>{`
        .service-hero {
          position: relative;
          padding: 80px 0 60px;
          overflow: hidden;
          background: linear-gradient(135deg, rgba(20, 20, 22, 0.95) 0%, rgba(10, 10, 12, 0.98) 100%);
        }
        [data-theme="light"] .service-hero {
          background: linear-gradient(135deg, rgba(245, 246, 248, 0.95) 0%, rgba(230, 232, 237, 0.98) 100%);
        }
        [data-theme="light"] .service-hero::before {
          opacity: 0.06;
        }
        .service-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: url("/assets/images/hero/hero-bg.webp");
          background-size: cover;
          background-position: center;
          opacity: 0.15;
          z-index: 0;
        }
        .service-hero::after {
          content: "";
          position: absolute;
          top: -200px;
          right: -200px;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, var(--tj-color-theme-primary) 0%, transparent 70%);
          opacity: 0.08;
          z-index: 0;
          pointer-events: none;
        }
        .service-hero .container {
          position: relative;
          z-index: 1;
        }
        .service-hero-breadcrumbs {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--tj-color-text-body);
          font-size: 14px;
          margin-bottom: 20px;
        }
        .service-hero-breadcrumbs a {
          color: var(--tj-color-text-body);
          text-decoration: none;
          transition: color 0.3s;
        }
        .service-hero-breadcrumbs a:hover {
          color: var(--tj-color-theme-primary);
        }
        .service-hero-breadcrumbs .current {
          color: var(--tj-color-theme-primary);
        }
        .service-hero-title {
          font-size: clamp(36px, 5vw, 64px);
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 20px;
          color: var(--tj-color-heading-primary);
        }
        .service-hero-desc {
          font-size: 16px;
          line-height: 1.7;
          color: var(--tj-color-text-body);
          margin-bottom: 32px;
          max-width: 540px;
        }
        .service-hero-logo-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 360px;
        }
        .service-hero-logo-glow {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .service-hero-logo-glow::before {
          content: "";
          width: 420px;
          height: 420px;
          max-width: 100%;
          max-height: 100%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(var(--tj-color-theme-primary-rgb, 76, 217, 100), 0.25) 0%, transparent 65%);
          filter: blur(40px);
        }
        .service-hero-logo {
          position: relative;
          z-index: 1;
          width: 360px;
          height: 360px;
          max-width: 100%;
          object-fit: contain;
          filter: drop-shadow(0 20px 60px rgba(0, 0, 0, 0.5));
        }
        .service-hero-partner {
          position: absolute;
          bottom: -140px;
          right: -140px;
          width: 300px;
          height: auto;
          z-index: 2;
        }
        @media (max-width: 991px) {
          .service-hero {
            padding: 40px 0 20px;
          }
          .service-hero-logo-wrap {
            min-height: 0;
            margin-top: 20px;
          }
          .service-hero-logo {
            width: 200px;
            height: 200px;
          }
        }
      `}</style>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="tj-fade-anim">
              <div className="service-hero-breadcrumbs">
                <Link href="/">Home</Link>
                <i className="tji-arrow-right"></i>
                <Link href="/services">Services</Link>
                <i className="tji-arrow-right"></i>
                <span className="current">{service.shortTitle}</span>
              </div>
              <h1 className="service-hero-title tj-split-text-2">
                {service.shortTitle}
              </h1>
              <p className="service-hero-desc">
                {service.intro[0]}
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <Link className="tj-primary-btn" href="/contact-us">
                  <span className="btn-text">
                    <span>Talk to an Expert</span>
                  </span>
                  <span className="btn-icon">
                    <i className="tji-arrow-right-2"></i>
                  </span>
                </Link>
                {service.freeTrialUrl && (
                  <a
                    className="tj-text-btn"
                    href={service.freeTrialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="btn-inner">
                      <span className="btn-icon">
                        <span><i className="tji-arrow-right-4"></i></span>
                      </span>
                      <span className="btn-text">
                        <span>Start Free Trial</span>
                      </span>
                      <span className="btn-icon">
                        <span><i className="tji-arrow-right-4"></i></span>
                      </span>
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="service-hero-logo-wrap tj-fade-anim" data-delay="0.2">
              <div className="service-hero-logo-glow" aria-hidden="true"></div>
              {service.logo && (
                service.freeTrialUrl ? (
                  <a
                    href={service.freeTrialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Sign up for ${service.shortTitle}`}
                  >
                    <img
                      src={service.logo}
                      alt={service.shortTitle}
                      className="service-hero-logo"
                    />
                  </a>
                ) : (
                  <img
                    src={service.logo}
                    alt={service.shortTitle}
                    className="service-hero-logo"
                  />
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
