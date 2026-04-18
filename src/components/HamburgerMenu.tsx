"use client";
import { useCallback, useState, useEffect } from "react";
import Link from "next/link";
import { navItems, type NavItem, type NavChild } from "@/data/navItems";

export default function HamburgerMenu() {
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  const closeMenu = useCallback(() => {
    document.querySelector(".hamburger-area")?.classList.remove("opened");
    document.querySelector(".body-overlay")?.classList.remove("opened");
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    const overlay = document.querySelector(".body-overlay");
    if (!overlay) return;
    const handleClick = () => closeMenu();
    overlay.addEventListener("click", handleClick);
    return () => overlay.removeEventListener("click", handleClick);
  }, [closeMenu]);

  const toggleSubmenu = useCallback((key: string) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const renderItems = (items: NavItem[] | NavChild[], prefix = "") => (
    <ul style={prefix ? { paddingLeft: 15, display: "block" } : undefined}>
      {items.map((item, i) => {
        const key = `${prefix}${i}`;
        const hasChildren = item.children && item.children.length > 0;
        const isOpen = openMenus[key];

        return (
          <li key={key} style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Link
                href={item.href}
                onClick={closeMenu}
                style={{
                  display: "block",
                  padding: "12px 0",
                  color: "#ffffff",
                  fontSize: prefix ? "14px" : "16px",
                  fontWeight: 500,
                  textDecoration: "none",
                  flex: 1,
                }}
              >
                {item.label}
              </Link>
              {hasChildren && (
                <button
                  onClick={() => toggleSubmenu(key)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--tj-color-theme-primary)",
                    fontSize: "18px",
                    cursor: "pointer",
                    padding: "12px 0 12px 12px",
                    lineHeight: 1,
                    transition: "transform 0.3s",
                    transform: isOpen ? "rotate(45deg)" : "none",
                  }}
                >
                  <i className="tji-plus"></i>
                </button>
              )}
            </div>
            {hasChildren && isOpen && renderItems(item.children!, `${key}-`)}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="hamburger-area d-lg-none">
      <div className="hamburger_bg"></div>
      <div className="hamburger_wrapper">
        <div className="hamburger_inner">
          <div className="hamburger_top d-flex align-items-center justify-content-between">
            <div className="hamburger_logo">
              <Link href="/" className="mobile_logo" onClick={closeMenu} style={{ textDecoration: "none" }}>
                <span style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: "22px", background: "linear-gradient(90deg, #2563EB 0%, #7C3AED 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "-0.02em" }}>WebCodeZen</span>
              </Link>
            </div>
            <div className="hamburger_close">
              <button className="hamburger_close_btn" onClick={closeMenu}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
          <div className="hamburger_menu" style={{ marginTop: 20, maxHeight: "60vh", overflowY: "auto" }}>
            {renderItems(navItems)}
          </div>
          <div className="hamburger-infos">
            <h5 className="hamburger-title">Contact</h5>
            <div className="contact-info">
              <div className="contact-item">
                <span className="subtitle">Email</span>
                <a className="contact-link" href="mailto:hello@webcodezen.com">hello@webcodezen.com</a>
              </div>
              <div className="contact-item">
                <span className="subtitle">Location</span>
                <span className="contact-link">Global — remote first</span>
              </div>
            </div>
          </div>
          <div className="hamburger-socials">
            <h5 className="hamburger-title">Follow Us</h5>
            <div className="social-links style-2">
              <ul>
                <li><a href="#" target="_blank" rel="noopener noreferrer"><i className="tji-instagram"></i></a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer"><i className="tji-facebook"></i></a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer"><i className="tji-linkedin"></i></a></li>
                <li><a href="#" target="_blank" rel="noopener noreferrer"><i className="tji-youtube"></i></a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
