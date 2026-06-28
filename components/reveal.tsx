"use client";

import type { ReactNode, ElementType } from "react";
import { useInView } from "@/lib/use-in-view";

interface RevealProps {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4 | 5;
  className?: string;
  as?: ElementType;
}

/**
 * Lightweight scroll-triggered reveal — pure CSS class toggle driven by the
 * shared useInView hook. Stagger via the delay prop (matches .delay-1..5
 * in globals.css).
 */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: RevealProps) {
  const ref = useInView<HTMLElement>();
  const delayCls = delay ? `delay-${delay}` : "";
  const Component = Tag as ElementType;

  return (
    <Component ref={ref} className={`rise-on-view rise-on-view--micro ${delayCls} ${className}`}>
      {children}
    </Component>
  );
}
