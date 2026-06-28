"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface TiltProps {
  children: ReactNode;
  max?: number;
  className?: string;
}

/**
 * Tilt — wraps children in a div that 3D-tilts toward the cursor on hover.
 *
 * Uses a rAF lerp so the rotation eases toward the target instead of mirroring
 * the cursor 1:1 (which feels jittery). When the cursor leaves, the target
 * snaps back to 0 and the lerp glides to rest.
 *
 * Touch devices and reduced-motion users are no-ops — children render flat.
 */
export function Tilt({ children, max = 10, className = "" }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let raf = 0;
    let alive = true;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      el.style.transform = `perspective(900px) rotateY(${currentX}deg) rotateX(${-currentY}deg)`;
      const settled = Math.abs(targetX - currentX) < 0.01 && Math.abs(targetY - currentY) < 0.01;
      if (alive && (!settled || targetX !== 0 || targetY !== 0)) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * max * 2;
      targetY = y * max * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      alive = false;
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [max]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`} style={{ transformStyle: "preserve-3d" }}>
      {children}
    </div>
  );
}
