"use client";

import { useLang } from "./lang-provider";
import { LINE_OA_ID, LINE_OA_URL } from "@/lib/copy";
import { LineIcon, ArrowIcon } from "./icons";
import { Reveal } from "./reveal";
import { MaskReveal } from "./mask-reveal";
import { Magnetic } from "./magnetic";

export function CTA() {
  const { tr } = useLang();

  return (
    <section className="snap-section relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border border-line bg-card p-8 shadow-paper sm:p-12">
            {/* Envelope stitch */}
            <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[28px] stitch" />

            {/* AIRMAIL barber-pole top edge — tiny postal authenticity tell */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
              style={{
                background:
                  "repeating-linear-gradient(135deg, rgba(184,85,63,0.65) 0 10px, transparent 10px 20px, rgba(155,134,156,0.6) 20px 30px, transparent 30px 40px)",
              }}
            />

            {/* Faded backdrop letters — breathing in and out very slowly */}
            <div
              aria-hidden
              className="breathe pointer-events-none absolute -right-8 -bottom-12 select-none font-display text-[180px] font-medium leading-none tracking-[-0.04em] text-accent sm:text-[240px]"
              style={{ transformOrigin: "100% 100%" }}
            >
              Dear
            </div>

            {/* Twinkling sparkles drifting across the card interior */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <Sparkle className="left-[18%] top-[22%] text-accent/55" delay="0s" />
              <Sparkle className="left-[34%] top-[68%] text-postage/45" delay="1.4s" />
              <Sparkle className="right-[28%] top-[18%] text-accent/40" delay="0.7s" />
              <Sparkle className="right-[14%] top-[58%] text-accent/55" delay="2.1s" />
              <Sparkle className="left-[52%] top-[42%] text-postage/35" delay="3.0s" />
            </div>

            <div className="relative grid grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-7">
                <p className="t-eyebrow text-accent-deep">{tr.cta.eyebrow}</p>
                <MaskReveal as="h2" className="mt-3 t-title text-ink">
                  {tr.cta.title}
                </MaskReveal>
                <p className="mt-4 max-w-lg t-body text-ink-soft">{tr.cta.body}</p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <a
                      href={LINE_OA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 t-body font-bold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-16px_rgba(74,64,54,0.55)] active:scale-[0.98]"
                      >
                      <LineIcon className="h-4 w-4" />
                      {tr.cta.button}
                      <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </Magnetic>
                  <div className="flex items-center gap-2 rounded-full border border-dashed border-accent/40 bg-paper px-4 py-2.5">
                    <span className="t-caption font-bold uppercase tracking-[0.16em] text-muted">{tr.cta.idLabel}</span>
                    <span className="font-display text-[18px] font-medium tracking-tight text-accent-deep tnum">{LINE_OA_ID}</span>
                  </div>
                </div>
              </div>

              {/* Stamp tile + wax seal */}
              <div className="md:col-span-5">
                <div className="relative ml-auto w-fit">
                  <div className="postmark w-fit tilt-r cursor-default">
                    <div className="relative">
                      <div className="absolute inset-0 -m-1.5 rounded-[20px] bg-postage/8 stamp" />
                      <div className="relative w-fit rounded-[16px] border-2 border-dashed border-postage/50 bg-paper px-5 py-5 text-center">
                        <p className="t-caption font-extrabold uppercase tracking-[0.18em] text-postage">First class</p>
                        <p className="mt-1 font-display text-[24px] font-medium tracking-tight text-postage sm:text-[26px]">DearFile</p>
                        <p className="mt-1 t-caption font-bold text-postage/70">via LINE OA</p>
                      </div>
                    </div>
                  </div>
                  {/* Wax seal pressed onto the corner — gradient gives the dome
                    a soft 3D, the inner ring + monogram reads as embossed wax */}
                  <WaxSeal className="absolute -bottom-3 -left-6 rotate-[-10deg] md:-left-5 md:-bottom-2" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WaxSeal({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`group relative h-[72px] w-[72px] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:rotate-[-2deg] hover:scale-105 ${className}`}
    >
      {/* Drop shadow base — sits *under* the seal, gives weight */}
      <div className="absolute inset-0 translate-y-1 rounded-full bg-postage/30 blur-md" />
      {/* The wax dome — radial gradient mimics how light catches a soft mound */}
      <div
        className="relative h-full w-full rounded-full border border-postage/80"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #d2725b 0%, #b8553f 45%, #8a3d2c 95%)",
          boxShadow:
            "inset 0 2px 4px rgba(255,255,255,0.35), inset 0 -3px 6px rgba(0,0,0,0.25), 0 6px 14px -6px rgba(138,61,44,0.6)",
        }}
      >
        {/* Embossed inner ring */}
        <div className="absolute inset-2 rounded-full border border-dashed border-paper/35" />
        {/* Monogram — uses Fraunces italic for that 19th-century crest feel */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-display italic font-medium leading-none text-paper/85"
            style={{ fontSize: "26px", textShadow: "0 1px 0 rgba(0,0,0,0.25)" }}
          >
            DF
          </span>
        </div>
      </div>
    </div>
  );
}

function Sparkle({ className = "", delay = "0s" }: { className?: string; delay?: string }) {
  return (
    <span
      className={`twinkle absolute inline-block ${className}`}
      style={{ animationDelay: delay }}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M12 2 L13.6 9.8 L21.2 11.4 L13.6 13 L12 20.8 L10.4 13 L2.8 11.4 L10.4 9.8 Z" />
      </svg>
    </span>
  );
}
