"use client";

import { useLang } from "./lang-provider";
import { LINE_OA_ID, LINE_OA_URL } from "@/lib/copy";
import { LineIcon, ArrowIcon } from "./icons";
import { Reveal } from "./reveal";

export function CTA() {
  const { tr } = useLang();

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border border-line bg-card p-10 shadow-paper sm:p-14">
            {/* Envelope stitch */}
            <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[28px] stitch" />

            {/* Faded backdrop letters */}
            <div aria-hidden className="pointer-events-none absolute -right-8 -bottom-12 select-none font-display text-[180px] font-medium leading-none tracking-[-0.04em] text-accent/8 sm:text-[240px]">
              Dear
            </div>

            <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-7">
                <p className="t-eyebrow text-accent-deep">{tr.cta.eyebrow}</p>
                <h2 className="mt-3 t-title text-ink">{tr.cta.title}</h2>
                <p className="mt-4 max-w-lg t-body text-ink-soft">{tr.cta.body}</p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={LINE_OA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 t-body font-bold text-paper transition-all hover:-translate-y-0.5"
                  >
                    <LineIcon className="h-4 w-4" />
                    {tr.cta.button}
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <div className="flex items-center gap-2 rounded-full border border-dashed border-accent/40 bg-paper px-4 py-2.5">
                    <span className="t-caption font-bold uppercase tracking-[0.16em] text-muted">{tr.cta.idLabel}</span>
                    <span className="font-display text-[18px] font-medium tracking-tight text-accent-deep tnum">{LINE_OA_ID}</span>
                  </div>
                </div>
              </div>

              {/* Stamp tile */}
              <div className="md:col-span-5">
                <div className="ml-auto w-fit tilt-r">
                  <div className="relative">
                    <div className="absolute inset-0 -m-1.5 rounded-[20px] bg-postage/8 stamp" />
                    <div className="relative w-fit rounded-[16px] border-2 border-dashed border-postage/50 bg-paper px-6 py-5 text-center">
                      <p className="t-caption font-extrabold uppercase tracking-[0.18em] text-postage">First class</p>
                      <p className="mt-1 font-display text-[26px] font-medium tracking-tight text-postage">DearFile</p>
                      <p className="mt-1 t-caption font-bold text-postage/70">via LINE OA</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
