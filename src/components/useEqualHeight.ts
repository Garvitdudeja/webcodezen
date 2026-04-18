"use client";
import { useEffect, useRef, useCallback } from "react";

/**
 * Hook that equalizes the height of child elements within a container.
 * Pass the returned ref to a container element, and all direct children
 * (or children matching the optional selector) will be set to the same height.
 *
 * @param selector - Optional CSS selector to target specific children (default: direct children)
 * @param deps - Optional dependency array to re-calculate on changes
 */
export default function useEqualHeight<T extends HTMLElement = HTMLDivElement>(
  selector?: string,
  deps: unknown[] = []
) {
  const containerRef = useRef<T>(null);

  const equalize = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = selector
      ? container.querySelectorAll<HTMLElement>(selector)
      : container.children;

    // Reset heights first
    Array.from(items).forEach((el) => {
      (el as HTMLElement).style.height = "auto";
    });

    // Find max height
    let maxHeight = 0;
    Array.from(items).forEach((el) => {
      const height = (el as HTMLElement).offsetHeight;
      if (height > maxHeight) maxHeight = height;
    });

    // Apply max height
    if (maxHeight > 0) {
      Array.from(items).forEach((el) => {
        (el as HTMLElement).style.height = `${maxHeight}px`;
      });
    }
  }, [selector]);

  useEffect(() => {
    equalize();
    window.addEventListener("resize", equalize);
    return () => window.removeEventListener("resize", equalize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [equalize, ...deps]);

  return containerRef;
}
