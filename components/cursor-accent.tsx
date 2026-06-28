"use client";

import { useEffect, useRef, useState } from "react";

/**
 * CursorAccent — a small, soft, blurred accent dot that follows the cursor
 * with a lerp delay. Mix-blend-multiply lets it tint whatever's underneath
 * with the warm lavender accent, so it reads as a glow on the paper texture
 * rather than a hard cursor replacement.
 *
 * Hidden on touch devices and reduced-motion users. Mounted once at the
 * layout level (see app/layout.tsx).
 */
export function CursorAccent() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    let targetX = -100, targetY = -100;
    let currentX = -100, currentY = -100;
    let raf = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      el.style.transform = `translate3d(${currentX - 12}px, ${currentY - 12}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      el.style.opacity = "1";
    };
    const onLeaveWindow = () => {
      el.style.opacity = "0";
    };
    // Cursor shrinks on interactive elements so it doesn't sit on top of UI
    // a user is trying to read.
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest("a, button, [role='button'], input, textarea, select, label");
      el.dataset.over = interactive ? "true" : "false";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeaveWindow);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeaveWindow);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="cursor-accent pointer-events-none fixed left-0 top-0 z-[60] h-9 w-9 rounded-full opacity-0"
      style={{
        background:
          "radial-gradient(circle, rgba(155,134,156,0.85) 0%, rgba(155,134,156,0.35) 40%, rgba(155,134,156,0) 75%)",
        boxShadow: "0 0 20px 4px rgba(155,134,156,0.25)",
        mixBlendMode: "multiply",
        transition: "opacity 280ms ease, width 320ms var(--ease-out-expo), height 320ms var(--ease-out-expo)",
        transform: "translate3d(-100px, -100px, 0)",
      }}
    />
  );
}
