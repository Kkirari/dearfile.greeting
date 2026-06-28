"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useLang } from "./lang-provider";
import { ArrowIcon, BookIcon } from "./icons";
import { PhoneMockup } from "./phone-mockup";
import { Magnetic } from "./magnetic";

/** Splits a string into words and wraps each in a <span class="word">, indexed for stagger. */
function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split(/(\s+)/).map((chunk, i) =>
        chunk.trim() === "" ? (
          <span key={i}>{chunk}</span>
        ) : (
          <span key={i} className="word" style={{ ["--i" as string]: i + offset }}>
            {chunk}
          </span>
        ),
      )}
    </>
  );
}

export function Hero() {
  const { tr, lang } = useLang();
  const tiltRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Mouse-driven 3D tilt on the phone column. We lerp toward the target each
  // frame instead of writing on every mousemove — gives the parallax a silky
  // settle rather than a jittery 1:1 mirror of cursor speed.
  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let raf = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.transform = `perspective(1000px) rotateY(${currentX}deg) rotateX(${-currentY}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: MouseEvent) => {
      const dx = e.clientX / window.innerWidth - 0.5;
      const dy = e.clientY / window.innerHeight - 0.5;
      targetX = dx * 7;
      targetY = dy * 7;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Scroll-driven parallax on the phone column — leaves the viewport at ~85%
  // of scroll speed, so as the user scrolls past Hero the phone "lags" the
  // text. Subtle, but adds genuine depth perception.
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const apply = () => {
      const y = window.scrollY;
      el.style.transform = `translate3d(0, ${y * -0.12}px, 0)`;
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" className="snap-section relative">
      {/* Decorative postmark */}
      <div aria-hidden className="pointer-events-none absolute right-6 top-24 hidden md:block">
        <div className="pointer-events-auto">
          <PostmarkBadge label={tr.hero.postmark} />
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:gap-10 sm:px-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6">
          <p className="rise t-eyebrow inline-flex items-center gap-2 text-accent-deep">
            <span className="inline-block h-px w-7 bg-accent-deep/60" />
            {tr.hero.eyebrow}
          </p>

          <h1 className="mt-5 t-display text-ink">
            {lang === "en" ? (
              <>
                <span className="block"><Words text={tr.hero.titleA} /></span>
                <span className="block t-display-italic text-accent-deep">
                  <Words text={tr.hero.titleB} offset={20} />
                </span>
                <span className="block"><Words text={tr.hero.titleC} offset={40} /></span>
              </>
            ) : (
              <span className="block">
                <Words text={tr.hero.titleA} />{" "}
                <span className="text-accent-deep"><Words text={tr.hero.titleB} offset={20} /></span>{" "}
                <Words text={tr.hero.titleC} offset={40} />
              </span>
            )}
          </h1>

          <p className="rise delay-3 mt-7 max-w-xl t-lede text-ink-soft">{tr.hero.lede}</p>

          <div className="rise delay-4 mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link
                href="/guide"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 t-body font-bold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-16px_rgba(74,64,54,0.55)] active:scale-[0.98]"
              >
                <BookIcon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-[6deg]" />
                {tr.hero.ctaPrimary}
                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 t-body font-bold text-ink transition-colors duration-300 hover:bg-paper-deep"
            >
              {tr.hero.ctaSecondary}
            </a>
          </div>

          {/* Stat strip */}
          <dl className="rise delay-5 mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {[
              { l: tr.hero.stat1Label, v: tr.hero.stat1Value },
              { l: tr.hero.stat2Label, v: tr.hero.stat2Value },
              { l: tr.hero.stat3Label, v: tr.hero.stat3Value },
            ].map((s, i) => (
              <div key={s.l} className="group bg-card px-4 py-3.5 transition-colors duration-300 hover:bg-paper-deep">
                <dt className="t-caption inline-flex items-center gap-1.5 text-muted">
                  {i === 2 && (
                    <span className="dot-pulse inline-block h-1.5 w-1.5 rounded-full bg-accent-deep text-accent-deep" />
                  )}
                  {s.l}
                </dt>
                <dd className="mt-0.5 font-display text-[20px] font-medium leading-tight tracking-tight text-ink transition-transform duration-500 group-hover:-translate-y-px">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Phone mockup column */}
        <div className="rise delay-2 md:col-span-6">
          <div ref={parallaxRef} className="will-change-transform">
            <div className="relative flex justify-center">
              {/* Base lavender glow */}
              <div aria-hidden className="pointer-events-none absolute -z-10 h-[380px] w-[380px] translate-y-10 rounded-full bg-accent/15 blur-3xl hue-drift sm:h-[420px] sm:w-[420px] md:h-[460px] md:w-[460px] md:translate-y-12" />
              {/* Slow rotating conic ring — barely visible, but adds warmth + life */}
              <div
                aria-hidden
                className="pointer-events-none absolute -z-10 h-[380px] w-[380px] translate-y-8 rounded-full opacity-50 blur-2xl spin-soft sm:h-[420px] sm:w-[420px] md:h-[460px] md:w-[460px] md:translate-y-10"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgba(155,134,156,0.0), rgba(155,134,156,0.35), rgba(184,85,63,0.18), rgba(155,134,156,0.35), rgba(155,134,156,0.0))",
                }}
              />
              <div ref={tiltRef} className="will-change-transform">
                <div className="float-soft">
                  <PhoneMockup />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Soft scroll cue */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block">
        <div className="flex flex-col items-center gap-1.5 t-caption font-bold uppercase tracking-[0.2em] text-muted">
          <span>Scroll</span>
          <span className="float-soft inline-block h-6 w-px bg-gradient-to-b from-muted/0 via-muted/60 to-muted/0" />
        </div>
      </div>
    </section>
  );
}

function PostmarkBadge({ label }: { label: string }) {
  return (
    <div className="postmark relative tilt-r cursor-default">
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
