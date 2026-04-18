"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

export default function ClientScripts() {
  useEffect(() => {
    // Scroll to top on page navigation
    window.scrollTo(0, 0);

    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    const w = window as any;
    if (w.ScrollSmoother) gsap.registerPlugin(w.ScrollSmoother);
    if (w.SplitText) gsap.registerPlugin(w.SplitText);

    // Set data-bg-image backgrounds
    document.querySelectorAll<HTMLElement>("[data-bg-image]").forEach((el) => {
      const bgImage = el.getAttribute("data-bg-image");
      if (bgImage) el.style.backgroundImage = `url(${bgImage})`;
    });

    // Initialize ScrollSmoother inside rAF so the new page layout is fully
    // measured before ScrollSmoother calculates heights.
    let smoother: any = null;
    const rafId = requestAnimationFrame(() => {
      if (w.ScrollSmoother) {
        const smoothWrapper = document.getElementById("smooth-wrapper");
        const smoothContent = document.getElementById("smooth-content");
        if (smoothWrapper && smoothContent) {
          gsap.config({ nullTargetWarn: false });
          smoother = w.ScrollSmoother.create({
            smooth: 1,
            effects: true,
            smoothTouch: 0.1,
            normalizeScroll: false,
            ignoreMobileResize: true,
            autoResize: false,
          });
          smoother.scrollTo(0, false);
          ScrollTrigger.refresh(true);
        }
      }
    });

    // Helper: is the element already visible in the viewport?
    const isInView = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    };

    // GSAP Controller
    const gsapController = () => {
      const SplitText = w.SplitText;
      // Fade animations
      gsap.utils.toArray<HTMLElement>(".tj-fade-anim").forEach((item) => {
        const fadeOffset = parseInt(item.getAttribute("data-offset") || "50");
        const delayValue = parseFloat(item.getAttribute("data-delay") || "0.15");
        const durationValue = parseFloat(item.getAttribute("data-duration") || "1.15");
        const fadeDirection = item.getAttribute("data-direction") || "bottom";
        const easeValue = item.getAttribute("data-ease") || "power2.out";

        const fromVars: gsap.TweenVars = {
          opacity: 0,
          ease: easeValue,
          duration: durationValue,
          delay: delayValue,
          x: fadeDirection === "left" ? -fadeOffset : fadeDirection === "right" ? fadeOffset : 0,
          y: fadeDirection === "top" ? -fadeOffset : fadeDirection === "bottom" ? fadeOffset : 0,
        };

        if (isInView(item)) {
          // Already visible — animate in immediately, no scroll trigger needed
          gsap.from(item, fromVars);
        } else {
          gsap.from(item, {
            ...fromVars,
            scrollTrigger: { trigger: item, start: "top 100%" },
          });
        }
      });

      // Zoom animations
      gsap.utils.toArray<HTMLElement>(".tj-zoom-anim").forEach((item) => {
        const delayValue = parseFloat(item.getAttribute("data-delay") || "0.15");
        const durationValue = parseFloat(item.getAttribute("data-duration") || "1.15");
        const zoomValue = item.getAttribute("data-zoom-value") || "0";

        const fromVars: gsap.TweenVars = {
          opacity: 0,
          ease: "power2.out",
          duration: durationValue,
          delay: delayValue,
          scale: zoomValue,
        };

        if (isInView(item)) {
          gsap.from(item, fromVars);
        } else {
          gsap.from(item, {
            ...fromVars,
            scrollTrigger: { trigger: item, start: "top 90%" },
          });
        }
      });

      // SplitText animations
      if (SplitText) {
        document.querySelectorAll(".tj-split-text-1").forEach((element) => {
          const el = element as HTMLElement;
          const split = new SplitText(el, { type: "lines,words,chars", linesClass: "split-line" });
          gsap.set(split.chars, { opacity: 0.3, x: -7 });
          gsap.to(split.chars, {
            scrollTrigger: {
              trigger: el,
              start: isInView(el) ? "top 110%" : "top 90%",
              end: "top 60%",
              scrub: 1.2,
              once: true,
            },
            x: 0, y: 0, opacity: 1, duration: 0.7, stagger: 0.2,
          });
        });

        document.querySelectorAll(".tj-split-text-2").forEach((element) => {
          const el = element as HTMLElement;
          const split = new SplitText(el, { type: "lines,words,chars", linesClass: "split-line" });
          gsap.set(el, { perspective: 400 });
          gsap.set(split.chars, { x: 100, opacity: 0, rotationX: 15 });
          gsap.to(split.chars, {
            scrollTrigger: {
              trigger: el,
              start: isInView(el) ? "top 110%" : "top 90%",
            },
            x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, rotationX: 0,
            duration: 0.5, stagger: 0.05, delay: 0.1, ease: "power3.inOut",
          });
        });

        document.querySelectorAll(".tj-split-text-5").forEach((element) => {
          const el = element as HTMLElement;
          const split = new SplitText(el, { type: "chars, words" });
          gsap.from(split.chars, {
            duration: 1, delay: 0.3, x: 20, autoAlpha: 0, stagger: 0.02, ease: "power2.out",
            scrollTrigger: isInView(el) ? undefined : { trigger: el, start: "top 85%" },
          });
        });
      }

      // Image reveal 1
      document.querySelectorAll(".img-reveal-1").forEach((element) => {
        const el = element as HTMLElement;
        const image = el.querySelector("img");
        if (!image) return;
        const tl = gsap.timeline({
          scrollTrigger: isInView(el) ? undefined : { trigger: el, start: "top 80%" },
        });
        tl.set(el, { autoAlpha: 1 });
        tl.from(el, { xPercent: 100, duration: 1.2, ease: "power2.out" });
        tl.from(image, { xPercent: -100, duration: 1.2, delay: -1.2, ease: "power2.out" });
      });

      // Image reveal 2
      document.querySelectorAll(".img-reveal-2").forEach((element) => {
        const el = element as HTMLElement;
        const image = el.querySelector("img");
        if (!image) return;
        const tl = gsap.timeline({
          scrollTrigger: isInView(el) ? undefined : { trigger: el, start: "top 80%" },
        });
        tl.set(el, { autoAlpha: 1 });
        tl.from(el, { opacity: 0, duration: 1.4, ease: "power2.out" });
        tl.from(image, { scale: 1.4, delay: -1.4, duration: 1.4, ease: "power2.out" });
      });

      ScrollTrigger.refresh(true);
    };

    // Counter controller
    const counterController = () => {
      document.querySelectorAll(".counter").forEach((counter) => {
        const target = parseInt(counter.textContent || "0");
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                let current = 0;
                const increment = target / 60;
                const timer = setInterval(() => {
                  current += increment;
                  if (current >= target) {
                    counter.textContent = String(target);
                    clearInterval(timer);
                  } else {
                    counter.textContent = String(Math.floor(current));
                  }
                }, 16);
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.5 }
        );
        observer.observe(counter);
      });
    };

    w.gsapController = gsapController;
    w.counterController = counterController;

    // Star ratings
    document.querySelectorAll<HTMLElement>(".star-ratings").forEach((el) => {
      const fillRating = el.querySelector<HTMLElement>(".fill-ratings");
      if (fillRating) fillRating.style.width = "100%";
    });

    // Copyright year
    const yearSpan = document.querySelector(".copyright-text span");
    if (yearSpan) {
      const currentYear = new Date().getFullYear();
      if (parseInt(yearSpan.textContent || "0") < currentYear) {
        yearSpan.textContent = String(currentYear);
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
      ScrollTrigger.getAll().forEach((t) => t.kill());
      if (smoother) smoother.kill();
    };
  }, []);

  return null;
}
