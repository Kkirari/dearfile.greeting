"use client";

import { useLang } from "./lang-provider";
import { Reveal } from "./reveal";
import { MaskReveal } from "./mask-reveal";
import { useInView } from "@/lib/use-in-view";

export function About() {
  const { tr } = useLang();
  const sigRef = useInView<SVGPathElement>({ threshold: 0.5 });

  return (
    <section id="story" className="snap-section relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="t-eyebrow text-accent-deep">{tr.about.eyebrow}</p>
            </Reveal>
            <MaskReveal delay={1} as="h2" className="mt-3 t-title text-ink">
              {tr.about.title}
            </MaskReveal>
            <Reveal delay={2}>
              <div className="mt-6 flex flex-wrap gap-2">
                <Pill>{tr.about.tag1}</Pill>
                <Pill>{tr.about.tag2}</Pill>
                <Pill>{tr.about.tag3}</Pill>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal delay={1}>
              <div className="relative">
                {/* Opening drop cap */}
                <span aria-hidden className="float-left mr-3 font-display text-[88px] font-medium leading-[0.7] tracking-tight text-accent">
                  &ldquo;
                </span>
                <p className="t-lede text-ink-soft">
                  {tr.about.body}
                  {/* Closing inline quote — keeps the letter feel symmetrical */}
                  <span aria-hidden className="ml-1 align-middle font-display text-[28px] leading-none text-accent">
                    &rdquo;
                  </span>
                </p>
              </div>
            </Reveal>

            {/* Faint marginalia — looks like a reader's penciled annotation */}
            <Reveal delay={2}>
              <div className="mt-6 flex items-start gap-3 border-l-2 border-dashed border-stitch pl-4">
                <p className="font-display italic text-[15px] text-muted">
                  p.s. {tr.about.tag1} · {tr.about.tag2} · {tr.about.tag3}
                </p>
              </div>
            </Reveal>

            {/* Signature line — flourish draws itself in on reveal */}
            <Reveal delay={3}>
              <div className="mt-10 flex items-center gap-3">
                <span className="inline-block h-px w-12 bg-stitch" />
                <span className="font-display italic text-[18px] text-accent-deep tracking-tight">— DearFile</span>
                <svg
                  viewBox="0 0 160 30"
                  className="h-7 w-32 text-accent-deep/70"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path
                    ref={sigRef}
                    className="path-draw"
                    d="M4 18 C 14 4, 28 4, 36 18 S 58 30, 70 16 C 78 6, 92 6, 100 18 C 108 28, 120 24, 132 14 C 140 8, 150 12, 156 20"
                  />
                </svg>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="t-caption rounded-full border border-line bg-card px-3 py-1.5 font-bold text-ink-soft">
      {children}
    </span>
  );
}
