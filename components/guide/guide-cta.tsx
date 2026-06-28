"use client";

import { useLang } from "../lang-provider";
import { LINE_OA_ID, LINE_OA_URL } from "@/lib/copy";
import { LineIcon, ArrowIcon } from "../icons";
import { Reveal } from "../reveal";
import { MaskReveal } from "../mask-reveal";
import { Magnetic } from "../magnetic";

export function GuideCTA() {
  const { tr } = useLang();
  const g = tr.guide;

  return (
    <section className="snap-section relative py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border border-line bg-card p-10 text-center shadow-paper sm:p-14">
            {/* Diagonal AIRMAIL stripe — visual echo of the home CTA */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-2"
              style={{
                background:
                  "repeating-linear-gradient(135deg, rgba(184,85,63,0.6) 0 8px, transparent 8px 16px, rgba(155,134,156,0.55) 16px 24px, transparent 24px 32px)",
              }}
            />

            <p className="t-eyebrow text-accent-deep">{g.cta.eyebrow}</p>
            <MaskReveal delay={1} as="h2" className="mx-auto mt-3 max-w-2xl t-title text-ink">
              {g.cta.title}
            </MaskReveal>
            <Reveal delay={2}>
              <p className="mx-auto mt-4 max-w-lg t-body text-ink-soft">{g.cta.body}</p>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Magnetic>
                  <a
                    href={LINE_OA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 t-body font-bold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-16px_rgba(74,64,54,0.55)]"
                  >
                    <LineIcon className="h-4 w-4 transition-transform duration-300 group-hover:rotate-[6deg]" />
                    {g.cta.button}
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Magnetic>
                <div className="flex items-center gap-2 rounded-full border border-dashed border-accent/40 bg-paper px-4 py-2.5">
                  <span className="t-caption font-bold uppercase tracking-[0.16em] text-muted">LINE OA ID</span>
                  <span className="font-display text-[18px] font-medium tracking-tight text-accent-deep tnum">
                    {LINE_OA_ID}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
