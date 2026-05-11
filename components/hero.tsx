"use client";

import { useLang } from "./lang-provider";
import { LINE_OA_URL } from "@/lib/copy";
import { LineIcon, ArrowIcon } from "./icons";
import { PhoneMockup } from "./phone-mockup";

export function Hero() {
  const { tr, lang } = useLang();

  return (
    <section id="top" className="relative">
      {/* Decorative postmark */}
      <div aria-hidden className="pointer-events-none absolute right-6 top-6 hidden md:block">
        <PostmarkBadge label={tr.hero.postmark} />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 pt-10 pb-20 sm:px-8 md:grid-cols-12 md:gap-10 md:pt-16 md:pb-28">
        <div className="md:col-span-7">
          <p className="rise t-eyebrow inline-flex items-center gap-2 text-accent-deep">
            <span className="inline-block h-px w-7 bg-accent-deep/60" />
            {tr.hero.eyebrow}
          </p>

          <h1 className="rise delay-1 mt-5 t-display text-ink">
            {lang === "en" ? (
              <>
                {tr.hero.titleA}
                <br />
                <span className="t-display-italic text-accent-deep">{tr.hero.titleB}</span>
                <br />
                {tr.hero.titleC}
              </>
            ) : (
              <>
                {tr.hero.titleA}
                <span className="text-accent-deep"> {tr.hero.titleB} </span>
                {tr.hero.titleC}
              </>
            )}
          </h1>

          <p className="rise delay-2 mt-7 max-w-xl t-lede text-ink-soft">{tr.hero.lede}</p>

          <div className="rise delay-3 mt-8 flex flex-wrap items-center gap-3">
            <a
              href={LINE_OA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 t-body font-bold text-paper transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-16px_rgba(74,64,54,0.55)]"
            >
              <LineIcon className="h-4 w-4" />
              {tr.hero.ctaPrimary}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 t-body font-bold text-ink transition-colors hover:bg-paper-deep"
            >
              {tr.hero.ctaSecondary}
            </a>
          </div>

          {/* Stat strip */}
          <dl className="rise delay-4 mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {[
              { l: tr.hero.stat1Label, v: tr.hero.stat1Value },
              { l: tr.hero.stat2Label, v: tr.hero.stat2Value },
              { l: tr.hero.stat3Label, v: tr.hero.stat3Value },
            ].map((s) => (
              <div key={s.l} className="bg-card px-4 py-3.5">
                <dt className="t-caption text-muted">{s.l}</dt>
                <dd className="mt-0.5 font-display text-[20px] font-medium leading-tight tracking-tight text-ink">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Phone mockup column */}
        <div className="rise delay-2 md:col-span-5">
          <div className="relative">
            {/* Soft glow behind device */}
            <div aria-hidden className="absolute inset-0 -z-10 mx-auto h-[420px] w-[420px] translate-y-12 rounded-full bg-accent/15 blur-3xl" />
            <PhoneMockup />
          </div>
        </div>
      </div>

      {/* Hairline divider */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rule-dotted t-caption uppercase tracking-[0.2em] font-bold">
          <span>DearFile · {new Date().getFullYear()}</span>
        </div>
      </div>
    </section>
  );
}

function PostmarkBadge({ label }: { label: string }) {
  return (
    <div className="postmark relative tilt-r">
      <div className="absolute inset-0 -m-1.5 rounded-full bg-postage/8 stamp" />
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-postage/50">
        <div className="text-center">
          <p className="t-caption font-extrabold uppercase tracking-[0.16em] text-postage">{label}</p>
          <p className="mt-1 font-display italic text-[15px] tracking-tight text-postage/80">via LINE</p>
        </div>
      </div>
    </div>
  );
}
