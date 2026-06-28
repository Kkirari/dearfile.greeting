"use client";

import { useLang } from "../lang-provider";
import { MaskReveal } from "../mask-reveal";
import { Reveal } from "../reveal";

/**
 * FAQ — built with native <details>/<summary> for zero-JS open/close and
 * built-in accessibility. Styled to feel like an editorial Q&A column.
 */
export function GuideFAQ() {
  const { tr } = useLang();
  const g = tr.guide;

  return (
    <section id="faq" className="snap-section relative py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-12 text-center">
          <Reveal>
            <p className="t-eyebrow text-accent-deep">{g.faq.eyebrow}</p>
          </Reveal>
          <MaskReveal delay={1} as="h2" className="mt-3 t-title text-ink">
            {g.faq.title}
          </MaskReveal>
        </div>

        <Reveal delay={1}>
          <ul className="divide-y divide-dashed divide-line rounded-3xl border border-line bg-card shadow-card">
            {g.faq.items.map((item, i) => (
              <li key={i}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-paper-deep/30">
                    <span className="flex items-center gap-3">
                      <span className="font-display text-[18px] font-medium tabular-nums text-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="t-strong text-ink">{item.q}</span>
                    </span>
                    {/* Plus → minus rotation on open via group-open */}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink-soft transition-transform duration-300 group-open:rotate-45 group-open:border-accent group-open:text-accent-deep">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 pl-[3.75rem] pr-12">
                    <p className="t-body text-ink-soft">{item.a}</p>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
