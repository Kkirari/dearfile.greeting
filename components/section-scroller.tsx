"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDownIcon } from "./icons";

const COOLDOWN_BUFFER_MS = 60;
const MIN_DURATION_MS = 700;
const MAX_DURATION_MS = 1400;

// easeInOutCubic — motion is distributed evenly across the whole duration.
// We deliberately do NOT use easeInOutExpo here: that curve does ~75% of the
// distance in the middle ~20% of the duration, which the eye reads as a
// "warp" between two near-still phases. Cubic gives a smooth, continuous glide.
const easeSectionScroll = (t: number) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? 3.5 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2.05;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function SectionScroller() {
  const [index, setIndex] = useState(0);
  const [total, setTotal] = useState(0);

  const indexRef = useRef(0);
  const lockedRef = useRef(false);
  const sectionsRef = useRef<HTMLElement[]>([]);
  const rafRef = useRef<number | null>(null);
  const cooldownRef = useRef<number | null>(null);
  const touchYRef = useRef<number>(0);
  // Progress bar mutates the DOM directly to avoid React re-rendering during
  // the rAF loop — those rerenders are what makes the scroll feel like it
  // "warps" between frames instead of gliding.
  const progressFillRef = useRef<HTMLDivElement | null>(null);

  const setCurrent = useCallback((i: number) => {
    indexRef.current = i;
    setIndex(i);
  }, []);

  const cancelAnim = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (cooldownRef.current !== null) {
      window.clearTimeout(cooldownRef.current);
      cooldownRef.current = null;
    }
  };

  const animateScroll = (targetY: number) => {
    cancelAnim();
    const startY = window.scrollY;
    const distance = targetY - startY;
    if (distance === 0) return 0;
    if (prefersReducedMotion()) {
      window.scrollTo({ top: targetY, left: 0, behavior: "instant" as ScrollBehavior });
      return 0;
    }
    // Scale duration sub-linearly with distance — single hops glide, multi-section
    // jumps (back-to-top) get a touch more breathing room without dragging out.
    const spans = Math.abs(distance) / Math.max(1, window.innerHeight);
    const duration = Math.max(
      MIN_DURATION_MS,
      Math.min(MAX_DURATION_MS, MIN_DURATION_MS + Math.sqrt(spans) * 220),
    );
    const startTime = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = easeSectionScroll(t);
      // Sub-pixel precision keeps the motion fluid on hi-dpi displays — flooring
      // to integers is what causes the visible "stair-step" warp.
      // `behavior: instant` is critical: without it, a `scroll-behavior: smooth`
      // somewhere on `<html>` would make the browser try to *smoothly* scroll
      // to each per-frame target, fighting our rAF and producing a visible warp.
      window.scrollTo({ top: startY + distance * eased, left: 0, behavior: "instant" as ScrollBehavior });
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return duration;
  };

  const goTo = useCallback(
    (i: number) => {
      const sections = sectionsRef.current;
      if (!sections.length) return;
      const clamped = Math.max(0, Math.min(sections.length - 1, i));
      if (clamped === indexRef.current && !lockedRef.current) return;
      const target = sections[clamped];
      const top = target.getBoundingClientRect().top + window.scrollY;
      const duration = animateScroll(top);
      setCurrent(clamped);
      lockedRef.current = true;
      cooldownRef.current = window.setTimeout(() => {
        lockedRef.current = false;
        cooldownRef.current = null;
      }, duration + COOLDOWN_BUFFER_MS);
    },
    [setCurrent],
  );

  useEffect(() => {
    const collect = () => {
      sectionsRef.current = Array.from(
        document.querySelectorAll<HTMLElement>(".snap-section"),
      );
      setTotal(sectionsRef.current.length);
    };
    collect();

    const computeIndex = () => {
      const sections = sectionsRef.current;
      if (!sections.length) return 0;
      const probe = window.scrollY + window.innerHeight * 0.35;
      let best = 0;
      for (let i = 0; i < sections.length; i++) {
        const top = sections[i].getBoundingClientRect().top + window.scrollY;
        if (top <= probe) best = i;
      }
      return best;
    };

    const writeProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      const el = progressFillRef.current;
      if (el) el.style.transform = `scaleX(${p})`;
    };

    setCurrent(computeIndex());
    writeProgress();

    // The page now scrolls naturally with wheel/touch/keys — we do NOT
    // intercept those events anymore. Native browser scroll feels fluid and
    // continuous; intercepting and snapping section-by-section was being read
    // as a "warp" because the whole viewport jumps in one go. We only handle
    // *click-driven* navigation (dot rail, nudge button, anchor links) and
    // animate those with our eased rAF so they still glide smoothly.
    const onScroll = () => {
      if (!lockedRef.current) setCurrent(computeIndex());
      writeProgress();
    };

    // Route in-page anchor clicks (Nav/Footer/CTA hash links) through goTo so
    // they animate smoothly instead of jumping. CSS `scroll-behavior` is `auto`
    // (see globals.css) so without this, the browser would teleport.
    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href || !href.startsWith("#") || href.length < 2) return;
      // Honour modifier keys and non-primary buttons (open in new tab, etc.).
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      const idx = sectionsRef.current.indexOf(el);
      if (idx === -1) return;
      e.preventDefault();
      goTo(idx);
    };

    // If the user starts scrolling manually mid-animation (e.g. they clicked
    // a nav link then changed their mind and started wheeling), drop the lock
    // and cancel our rAF so we never fight their input.
    const onUserTakeover = () => {
      if (!lockedRef.current) return;
      cancelAnim();
      lockedRef.current = false;
    };

    // Scroll to next/prev section on wheel input, using the same eased glide as
    // clicks so motion stays continuous and does not jar the reader mid-PR.
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (lockedRef.current) return;
      const delta = e.deltaY || e.deltaX;
      if (Math.abs(delta) < 40) return;
      const direction = delta > 0 ? 1 : -1;
      const next = Math.max(0, Math.min(sectionsRef.current.length - 1, indexRef.current + direction));
      if (next === indexRef.current) return;
      goTo(next);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchYRef.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (lockedRef.current) return;
      const endY = e.changedTouches[0].clientY;
      const diff = touchYRef.current - endY;
      const threshold = 40;
      if (Math.abs(diff) < threshold) return;
      const direction = diff > 0 ? 1 : -1;
      const next = Math.max(0, Math.min(sectionsRef.current.length - 1, indexRef.current + direction));
      if (next === indexRef.current && direction === 1) return;
      goTo(next);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (lockedRef.current) return;
      const sections = sectionsRef.current;
      if (!sections.length) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        if (indexRef.current >= sections.length - 1) return;
        goTo(indexRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        if (indexRef.current <= 0) return;
        goTo(indexRef.current - 1);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", collect);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("wheel", onUserTakeover, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", (e) => {
      onTouchEnd(e);
      if (lockedRef.current) {
        cancelAnim();
        lockedRef.current = false;
      }
    }, { passive: true });
    document.addEventListener("click", onAnchorClick);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", collect);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("wheel", onUserTakeover);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", (e) => {
        if (onTouchEnd) onTouchEnd(e as TouchEvent);
        if (lockedRef.current) {
          cancelAnim();
          lockedRef.current = false;
        }
      });
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("keydown", onKeyDown);
      cancelAnim();
    };
  }, [goTo, setCurrent]);

  if (total === 0) return null;

  const atLast = index >= total - 1;
  const onClick = () => goTo(atLast ? 0 : index + 1);

  return (
    <>
      {/* Top scroll-progress bar — thin paper rule that fills as you advance.
       * Width is driven by direct DOM writes (see writeProgress) so the rAF
       * scroll animation isn't competing with React renders. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-line/40"
      >
        <div
          ref={progressFillRef}
          className="h-full origin-left bg-accent-deep/85"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Section dot rail — vertical, centered on the right edge. Click to jump. */}
      <nav
        aria-label="Section navigation"
        className="fade-in fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 sm:right-8 sm:flex"
      >
        {Array.from({ length: total }).map((_, i) => {
          const active = i === index;
          return (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to section ${i + 1}`}
              aria-current={active ? "true" : undefined}
              className="group relative flex h-5 w-5 items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-500 ease-[var(--ease-out-expo)] ${
                  active
                    ? "h-2.5 w-2.5 bg-ink shadow-[0_0_0_4px_rgba(155,134,156,0.18)]"
                    : "h-2 w-2 bg-muted/50 group-hover:scale-125 group-hover:bg-ink-soft"
                }`}
              />
              <span
                aria-hidden
                className={`block rounded-full transition-all duration-500 ease-[var(--ease-out-expo)] ${
                  active
                    ? "h-2 w-2 bg-muted/40"
                    : "h-0 w-0 opacity-0"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Next-section nudge button — bottom right. */}
      <button
        type="button"
        onClick={onClick}
        aria-label={atLast ? "Back to top" : "Next section"}
        className="group fade-in fixed bottom-6 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-card/90 text-ink-soft shadow-paper backdrop-blur-md transition-[transform,background-color,color,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:bg-paper-deep hover:text-ink hover:shadow-[0_18px_32px_-16px_rgba(74,64,54,0.45)] active:translate-y-0 active:scale-95 sm:bottom-8 sm:right-8 sm:h-14 sm:w-14"
      >
        <span className="pointer-events-none absolute inset-0 rounded-full bg-accent/0 transition-colors duration-500 group-hover:bg-accent/5" />
        <ChevronDownIcon
          className={`relative h-5 w-5 transition-transform duration-500 ease-[var(--ease-out-expo)] ${
            atLast ? "-rotate-180" : "group-hover:translate-y-0.5"
          }`}
        />
      </button>
    </>
  );
}
