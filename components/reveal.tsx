"use client";

import { useEffect, useRef, type ReactNode, type ElementType } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4 | 5;
  className?: string;
  as?: ElementType;
}

// Lightweight scroll-triggered reveal — pure CSS class toggle.
// Stagger via the delay prop (matches .delay-1..5 in globals.css).
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("in-view");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const delayCls = delay ? `delay-${delay}` : "";
  const Component = Tag as ElementType;

  return (
    <Component ref={ref as React.Ref<HTMLElement>} className={`rise-on-view ${delayCls} ${className}`}>
      {children}
    </Component>
  );
}
