"use client";

import { useEffect, useRef } from "react";

interface UseInViewOptions {
  /** When the element should be considered "in view" (0–1). Default 0.15. */
  threshold?: number;
  /** Rect-margin tweak passed to IO. Default "0px 0px -40px 0px". */
  rootMargin?: string;
  /** Class added once the element is in view. Default "in-view". */
  className?: string;
  /** If false, the class is toggled off when the element leaves view. Default true. */
  once?: boolean;
}

/**
 * Adds a className to the referenced element when it scrolls into view.
 *
 * Single source of truth for the IntersectionObserver pattern used by
 * Reveal, MaskReveal, the HowItWorks stitched rail, and the About signature.
 * Centralising the logic means tuning (threshold, rootMargin) happens once.
 */
export function useInView<T extends Element>({
  threshold = 0.15,
  rootMargin = "0px 0px -40px 0px",
  className = "in-view",
  once = true,
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add(className);
            if (once) io.unobserve(el);
          } else if (!once) {
            el.classList.remove(className);
          }
        });
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, className, once]);

  return ref;
}
