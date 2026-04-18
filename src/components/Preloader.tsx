"use client";
import { useEffect } from "react";

export default function Preloader() {
  useEffect(() => {
    const preloader = document.querySelector<HTMLElement>(".preloader");
    if (!preloader) return;

    // Reset in case the DOM element was reused from a previous page navigation
    preloader.style.display = "flex";
    preloader.classList.remove("is-loaded");
    preloader.classList.add("is-loading");

    const t1 = setTimeout(() => {
      preloader.classList.remove("is-loading");
      preloader.classList.add("is-loaded");

      const t2 = setTimeout(() => {
        preloader.style.display = "none";
        const w = window as any;
        if (w.gsapController) w.gsapController();
        if (w.counterController) w.counterController();
      }, 600);

      // Store inner timeout so outer cleanup can reach it
      (preloader as any)._t2 = t2;
    }, 1000);

    return () => {
      clearTimeout(t1);
      clearTimeout((preloader as any)._t2);
    };
  }, []);

  return (
    <div className="preloader is-loading">
      <div className="loading-container">
        <div className="loading"></div>
        <div id="loading-icon">
          <img src="/assets/images/hero/Loading.png" alt="Loading" style={{ height: "50px", width: "auto" }} />
        </div>
      </div>
    </div>
  );
}
