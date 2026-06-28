"use client";

import Link from "next/link";
import { useLang } from "../lang-provider";
import { MaskReveal } from "../mask-reveal";
import { Reveal } from "../reveal";
import { BookIcon, ArrowIcon } from "../icons";

/**
 * Guide page hero — quieter than the home hero on purpose. The job is to
 * orient the reader (where they are, how long it'll take), not to sell.
 * The decorative right-side "table of contents" card hints at structure.
 */
export function GuideHero() {
  const { tr } = useLang();
  const g = tr.guide;

  return (
    <section className="snap-section relative pt-28 pb-12 sm:pt-32 sm:pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-7">
          {/* Back link — a soft return path so the page doesn't feel like a one-way trip */}
          <Reveal>
            <Link
              href="/"
              className="t-caption inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 font-bold text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
            >
              {g.backHome}
            </Link>
          </Reveal>

          <Reveal delay={1}>
            <p className="mt-6 t-eyebrow inline-flex items-center gap-2 text-accent-deep">
              <BookIcon className="h-3.5 w-3.5" />
              {g.hero.eyebrow}
            </p>
          </Reveal>

          <MaskReveal delay={2} as="h1" className="mt-4 t-display text-ink">
            {g.hero.title}
          </MaskReveal>

          <Reveal delay={3}>
            <p className="mt-6 max-w-xl t-lede text-ink-soft">{g.hero.lede}</p>
          </Reveal>

          <Reveal delay={4}>
            <div className="mt-7 flex flex-wrap items-center gap-3 t-caption text-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-stitch bg-paper px-3 py-1 font-bold uppercase tracking-[0.14em]">
                <span className="h-1.5 w-1.5 rounded-full bg-postage" />
                {g.readTime}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.14em]">
                · 5 {g.stepsEyebrow.toLowerCase()} · FAQ
              </span>
            </div>
          </Reveal>
        </div>

        {/* Mini table-of-contents card — sets expectations and works as
          * anchor-link shortcuts to each section */}
        <Reveal delay={2} className="md:col-span-5">
          <aside className="relative rounded-3xl border border-line bg-card p-6 shadow-paper">
            {/* Stitched inner border = postcard treatment */}
            <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[18px] stitch opacity-70" />
            <div className="relative">
              <p className="t-eyebrow text-accent-deep">CONTENTS</p>
              <ol className="mt-4 space-y-3">
                {g.steps.map((s) => (
                  <li key={s.n} className="group flex items-baseline gap-3">
                    <span className="font-display text-[18px] font-medium tabular-nums text-muted group-hover:text-accent-deep">
                      {s.n}
                    </span>
                    <a
                      href={`#step-${s.n}`}
                      className="t-body flex-1 font-medium text-ink-soft transition-colors group-hover:text-ink"
                    >
                      {s.title}
                    </a>
                    <ArrowIcon className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                  </li>
                ))}
                <li className="group flex items-baseline gap-3 border-t border-dashed border-line pt-3">
                  <span className="font-display italic text-[16px] text-postage">?</span>
                  <a href="#faq" className="t-body flex-1 font-medium text-ink-soft transition-colors group-hover:text-ink">
                    {tr.guide.faq.title}
                  </a>
                  <ArrowIcon className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                </li>
              </ol>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
