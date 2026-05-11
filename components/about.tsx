"use client";

import { useLang } from "./lang-provider";
import { Reveal } from "./reveal";

export function About() {
  const { tr } = useLang();

  return (
    <section id="story" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="t-eyebrow text-accent-deep">{tr.about.eyebrow}</p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-3 t-title text-ink">{tr.about.title}</h2>
            </Reveal>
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
                {/* Drop cap */}
                <span aria-hidden className="float-left mr-3 font-display text-[88px] font-medium leading-[0.7] tracking-tight text-accent">
                  &ldquo;
                </span>
                <p className="t-lede text-ink-soft">{tr.about.body}</p>
              </div>
            </Reveal>

            {/* Signature line */}
            <Reveal delay={3}>
              <div className="mt-10 flex items-center gap-3">
                <span className="inline-block h-px w-12 bg-stitch" />
                <span className="font-display italic text-[18px] text-accent-deep tracking-tight">— DearFile</span>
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
