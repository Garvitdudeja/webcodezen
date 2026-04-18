"use client";
import { useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import { navItems, type NavItem } from "@/data/navItems";

interface HeaderProps {
  sticky?: boolean;
}

function isActive(pathname: string, item: NavItem): boolean {
  if (item.href === "/") return pathname === "/";
  if (pathname === item.href) return true;
  if (pathname.startsWith(item.href + "/")) return true;
  if (item.children?.some((c) => pathname === c.href || c.children?.some((gc) => pathname === gc.href))) return true;
  return false;
}

export default function Header({ sticky = false }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const openMobileMenu = useCallback(() => {
    document.querySelector(".hamburger-area")?.classList.add("opened");
    document.querySelector(".body-overlay")?.classList.add("opened");
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    if (sticky) {
      const handleScroll = () => {
        const stickyHeader = document.querySelector(".header-sticky");
        if (stickyHeader) {
          if (window.scrollY > 500) {
            stickyHeader.classList.add("sticky");
          } else {
            stickyHeader.classList.remove("sticky");
          }
        }
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [sticky]);

  const headerClass = sticky
    ? "header-area header-1 header-7 header-duplicate header-sticky"
    : "header-area header-1 header-7 header-absolute";

  return (
    <header className={headerClass}>
      <div className="header-bottom">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="header-wrapper">
                <div className="site_logo">
                  <Link className="logo" href="/" style={{ textDecoration: "none" }}>
                    <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: "24px", background: "linear-gradient(90deg, #2563EB 0%, #7C3AED 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "-0.02em" }}>WebCodeZen</span>
                  </Link>
                </div>

                <div className="menu-area d-none d-lg-inline-flex align-items-center">
                  <nav className="mainmenu" id={!sticky ? "mobile-menu" : undefined}>
                    <ul>
                      {navItems.map((item) => {
                        const active = isActive(pathname, item);
                        return (
                          <li
                            key={item.label}
                            className={`${item.children ? "has-dropdown" : ""} ${active ? "current-menu-ancestor" : ""}`}
                          >
                            <Link href={item.href}>
                              {item.label}
                              {item.children && <i className="bi bi-chevron-down" style={{ fontSize: "11px", marginLeft: "5px", verticalAlign: "middle" }}></i>}
                            </Link>
                            {item.children && (
                              <ul className="sub-menu">
                                {item.children.map((child) => (
                                  <li
                                    key={child.label}
                                    className={`${pathname === child.href ? "current-menu-item" : ""} ${child.children ? "has-dropdown" : ""}`}
                                  >
                                    <Link href={child.href}>{child.label}</Link>
                                    {child.children && (
                                      <ul className="sub-menu">
                                        {child.children.map((grandchild) => (
                                          <li key={grandchild.label} className={pathname === grandchild.href ? "current-menu-item" : ""}>
                                            <Link href={grandchild.href}>{grandchild.label}</Link>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>

                <div className="header-right-item d-none d-lg-inline-flex">
                  <button
                    onClick={toggleTheme}
                    aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                    style={{
                      background: "var(--tj-color-theme-primary)",
                      border: "none",
                      cursor: "pointer",
                      color: "#0f1110",
                      fontSize: "14px",
                      padding: "7px 13px",
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      borderRadius: "999px",
                      fontWeight: 600,
                      fontFamily: "inherit",
                      transition: "opacity 0.2s",
                    }}
                  >
                    <i className={theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill"}></i>
                    <span style={{ fontSize: "12px" }}>{theme === "dark" ? "Light" : "Dark"}</span>
                  </button>
                  <div className="header-button header-book-btn">
                    <Link className="tj-primary-btn" href="/contact-us">
                      <span className="btn-text"><span>Get a Consultation</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-2"></i></span>
                    </Link>
                  </div>
                </div>

                <div className="d-flex d-lg-none align-items-center gap-2">
                  <button
                    onClick={toggleTheme}
                    aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                    style={{
                      background: "var(--tj-color-theme-primary)",
                      border: "none",
                      cursor: "pointer",
                      color: "#0f1110",
                      fontSize: "18px",
                      padding: "6px 12px",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      borderRadius: "999px",
                      fontWeight: 600,
                      fontFamily: "inherit",
                      transition: "opacity 0.2s",
                    }}
                  >
                    <i className={theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill"}></i>
                    <span style={{ fontSize: "12px" }}>{theme === "dark" ? "Light" : "Dark"}</span>
                  </button>
                  <button className="menu_btn mobile_menu_bar" onClick={openMobileMenu}>
                    <span className="cubes">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
