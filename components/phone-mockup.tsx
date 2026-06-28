"use client";

import Image from "next/image";
import { useLang } from "./lang-provider";
import { SparkleIcon } from "./icons";

/**
 * Editorial phone frame containing the real DearFile screenshot at /public/mockup.jpg.
 * Dark device shell + notch + floating postal "AI hint" badge keep the editorial voice;
 * the screen interior is the real product mockup so the marketing surface stays truthful.
 *
 * Decorative additions:
 * - Glass reflection sweep across the screen (diagonal sheen, very low alpha).
 * - Subtle device-edge highlights (left + top) so the matte shell feels solid.
 * - A second floating tag at the bottom-right calling out the LIFF runtime.
 */
export function PhoneMockup() {
  const { tr } = useLang();

  return (
    <div className="relative mx-auto w-[280px] sm:w-[320px]">
      {/* Floating postal hint — top-left */}
      <div className="absolute -top-4 -left-8 z-20 hidden rotate-[-8deg] sm:block">
        <div className="rounded-full border border-dashed border-postage/60 bg-paper px-3 py-1.5 shadow-paper">
          <span className="t-caption flex items-center gap-1.5 font-bold text-postage">
            <SparkleIcon className="h-3.5 w-3.5" />
            {tr.phone.aiHint}
          </span>
        </div>
      </div>

      {/* LIFF runtime badge — bottom-right, balances the AI hint */}
      <div className="absolute -bottom-3 -right-6 z-20 hidden rotate-[6deg] sm:block">
        <div className="flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 shadow-card">
          <span className="h-1.5 w-1.5 rounded-full bg-[#06C755] dot-pulse text-[#06C755]" />
          <span className="t-caption font-extrabold uppercase tracking-[0.16em] text-ink-soft">
            LIFF · LINE
          </span>
        </div>
      </div>

      {/* Device shell */}
      <div className="relative rounded-[44px] border border-ink/10 bg-[#1c1a18] p-2.5 shadow-[0_40px_80px_-30px_rgba(74,64,54,0.55),0_18px_40px_-22px_rgba(155,134,156,0.4)]">
        {/* Edge highlight — fakes a glossy bezel reflection on the upper-left curve */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[44px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 28%)",
          }}
        />

        {/* Notch */}
        <div className="absolute left-1/2 top-3 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black/85" />

        {/* Screen — real mockup */}
        <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[36px] bg-paper">
          <Image
            src="/mockup.jpg"
            alt="DearFile app interface"
            fill
            sizes="(min-width: 640px) 320px, 280px"
            className="object-cover object-top"
            priority
          />
          {/* Glass reflection sweep across the screen — almost invisible but
            * catches the eye when the page is in motion, sells the "real glass" feel */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(125deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 30%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.06) 100%)",
              mixBlendMode: "screen",
            }}
          />
          {/* Subtle vignette inside the bezel so the panel edges read as black */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[36px]"
            style={{
              boxShadow: "inset 0 0 20px 2px rgba(0,0,0,0.18)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
