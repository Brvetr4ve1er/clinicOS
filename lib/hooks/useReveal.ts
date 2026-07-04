"use client";

import { useEffect, useRef } from "react";

/**
 * IntersectionObserver-based reveal hook.
 * Adds `is-visible` to the target the first time it enters the viewport.
 *
 * Pair with `[data-reveal]` or `[data-reveal-stagger]` in globals.css for free fade-up.
 *
 * Usage:
 *   const ref = useReveal<HTMLDivElement>();
 *   return <div ref={ref} data-reveal>…</div>;
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: IntersectionObserverInit = { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      node.classList.add("is-visible");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      options
    );

    io.observe(node);
    return () => io.disconnect();
  }, [options]);

  return ref;
}
