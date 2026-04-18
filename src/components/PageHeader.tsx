import Link from "next/link";

interface PageHeaderProps {
  title: string;
  breadcrumbs?: { label: string; href?: string }[];
  logo?: string;
  cta?: { label: string; href: string; icon?: string; download?: boolean };
}

export default function PageHeader({ title, breadcrumbs, logo, cta }: PageHeaderProps) {
  const items = breadcrumbs || [
    { label: "Home", href: "/" },
    { label: title },
  ];

  return (
    <section className="tj-page-header fix">
      <div className="hero-bg" data-bg-image="/assets/images/hero/hero-bg.webp"></div>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="tj-page-header-content text-center">
              {logo && (
                <div className="tj-fade-anim" style={{ marginBottom: 20 }}>
                  <img
                    src={logo}
                    alt={title}
                    style={{ height: 64, width: "auto", objectFit: "contain" }}
                  />
                </div>
              )}
              <h1 className="tj-page-title tj-split-text-2">{title}</h1>
              <div className="tj-page-link tj-fade-anim" data-delay="0.3">
                {items.map((item, index) => (
                  <span key={index}>
                    {index === 0 && (
                      <i className="tji-home"></i>
                    )}
                    {index > 0 && (
                      <i className="tji-arrow-right"></i>
                    )}
                    {item.href ? (
                      <Link href={item.href}>{item.label}</Link>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </span>
                ))}
              </div>
              {cta && (
                <div className="tj-fade-anim" data-delay="0.5" style={{ marginTop: 24 }}>
                  <a
                    href={cta.href}
                    className="tj-primary-btn"
                    {...(cta.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <span className="btn-text"><span>{cta.label}</span></span>
                    {cta.icon && (
                      <span className="btn-icon"><i className={cta.icon}></i></span>
                    )}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
