"use client";

import type { ReactNode, ElementType } from "react";
import { useInView } from "@/lib/use-in-view";

interface MaskRevealProps {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4 | 5;
  as?: ElementType;
  className?: string;
}

/**
 * Editorial headline reveal — combines blur, translateY, and opacity into a
 * single "ink resolving into focus" transition. Much more visible than a
 * clip-path wipe and works for both Thai (Sarabun) and English (Fraunces)
 * type without descender-clipping issues.
 *
 * Trigger is the shared useInView hook; stagger via `delay`.
 */
export function MaskReveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: MaskRevealProps) {
  const ref = useInView<HTMLElement>({ threshold: 0.2 });
  const delayCls = delay ? `delay-${delay}` : "";
  const Component = Tag as ElementType;

  return (
    <Component ref={ref} className={`mask-reveal mask-reveal--settled ${delayCls} ${className}`}>
      {children}
    </Component>
  );
}
