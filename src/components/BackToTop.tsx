"use client";
import { useEffect, useCallback } from "react";

export default function BackToTop() {
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const btn = document.getElementById("back_to_top");
      if (btn) {
        if (window.scrollY > 1200) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="back-to-top-wrapper">
      <button id="back_to_top" type="button" className="back-to-top-btn" onClick={scrollToTop}>
        <span className="back_to_top_icon"><i className="tji-arrow-up-4"></i></span>
        <span className="back_to_top_text">Scroll Top</span>
      </button>
    </div>
  );
}
