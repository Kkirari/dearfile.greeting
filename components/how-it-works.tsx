"use client";

import { useLang } from "./lang-provider";
import { Reveal } from "./reveal";

export function HowItWorks() {
  const { tr } = useLang();

  return (
    <section id="how" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 text-center">
          <Reveal>
            <p className="t-eyebrow text-accent-deep">{tr.how.eyebrow}</p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-3 t-title text-ink">{tr.how.title}</h2>
          </Reveal>
        </div>

        {/* Three steps with a horizontal stitched rail on desktop. */}
        <div className="relative">
          {/* The stitched rail */}
          <div aria-hidden className="absolute left-0 right-0 top-[58px] hidden h-px md:block">
            <div className="mx-24 h-px bg-[repeating-linear-gradient(to_right,var(--color-stitch)_0_6px,transparent_6px_12px)]" />
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {tr.how.steps.map((s, i) => (
              <Reveal key={s.n} delay={(i + 1) as 1 | 2 | 3}>
                <Step n={s.n} title={s.title} body={s.body} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Numbered postal-stamp medallion */}
      <div className="relative">
        <div className="absolute inset-0 -m-1.5 rounded-full bg-paper stamp" />
        <div className="relative flex h-[116px] w-[116px] items-center justify-center rounded-full border-2 border-dashed border-accent/40 bg-card">
          <span className="font-display text-[44px] font-medium leading-none tracking-tight text-accent-deep tnum">{n}</span>
        </div>
      </div>

      <h3 className="mt-7 font-display text-[22px] font-medium leading-tight tracking-tight text-ink">{title}</h3>
      <p className="mt-3 max-w-xs t-body text-ink-soft">{body}</p>
    </div>
  );
}
