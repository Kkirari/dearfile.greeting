"use client";

import { useLang } from "./lang-provider";
import { Reveal } from "./reveal";
import { MaskReveal } from "./mask-reveal";
import { useInView } from "@/lib/use-in-view";
import { LineIcon, ArrowIcon, SparkleIcon } from "./icons";

const STEP_VISUALS = [
  { Icon: LineIcon,    tone: "text-[#06C755]" },  // LINE brand green
  { Icon: ArrowIcon,   tone: "text-accent-deep" },
  { Icon: SparkleIcon, tone: "text-postage" },
] as const;

export function HowItWorks() {
  const { tr, lang } = useLang();
  const railRef = useInView<HTMLDivElement>({ threshold: 0.35 });

  return (
    <section id="how" className="snap-section relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 text-center">
          <Reveal>
            <p className="t-eyebrow text-accent-deep">{tr.how.eyebrow}</p>
          </Reveal>
          <MaskReveal delay={1} as="h2" className="mt-3 t-title text-ink">
            {tr.how.title}
          </MaskReveal>
        </div>

        {/* Three steps with a horizontal stitched rail on desktop. */}
        <div className="relative">
          {/* The stitched rail — draws in left→right via .rail-draw + .in-view */}
          <div aria-hidden className="absolute left-0 right-0 top-[64px] hidden h-px md:top-[72px]">
            <div
              ref={railRef}
              className="rail-draw mx-20 h-px bg-[repeating-linear-gradient(to_right,var(--color-stitch)_0_6px,transparent_6px_12px)] md:mx-24"
            />
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 xl:gap-10">
            {tr.how.steps.map((s, i) => {
              const v = STEP_VISUALS[i];
              return (
                <Reveal key={s.n} delay={(i + 1) as 1 | 2 | 3}>
                  <Step
                    n={s.n}
                    title={s.title}
                    body={s.body}
                    Icon={v.Icon}
                    tone={v.tone}
                    preview={<StepPreview index={i} lang={lang} />}
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  n,
  title,
  body,
  Icon,
  tone,
  preview,
}: {
  n: string;
  title: string;
  body: string;
  Icon: React.ComponentType<{ className?: string }>;
  tone: string;
  preview: React.ReactNode;
}) {
  return (
    <div className="group flex flex-col items-center text-center">
      {/* Numbered postal-stamp medallion with a small action-icon clipped to
       * the bottom-right edge — reads as a postage stamp with a wax tag. */}
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 -m-1.5 rounded-full bg-paper stamp transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-12" />
        <div className="relative flex h-[116px] w-[116px] items-center justify-center rounded-full border-2 border-dashed border-accent/40 bg-card transition-[border-color,box-shadow] duration-500 group-hover:border-accent group-hover:shadow-[0_18px_36px_-18px_rgba(155,134,156,0.55)]">
          <span className="font-display text-[44px] font-medium leading-none tracking-tight text-accent-deep tnum">
            {n}
          </span>
        </div>
        {/* Action icon tag — anchored to bottom-right, lifted on a tilt */}
        <span
          aria-hidden
          className={`absolute -bottom-1 -right-2 flex h-9 w-9 rotate-6 items-center justify-center rounded-full border border-line bg-paper shadow-[0_4px_10px_-4px_rgba(74,64,54,0.25)] transition-transform duration-500 group-hover:rotate-[-4deg] ${tone}`}
        >
          <Icon className="h-4 w-4" />
        </span>
      </div>

      <h3 className="mt-7 font-display text-[22px] font-medium leading-[1.15] tracking-tight text-ink md:text-[24px]">{title}</h3>
      <p className="mt-3 max-w-xs t-body text-ink-soft">{body}</p>

      {/* Per-step "what it looks like" preview card */}
      <div className="mt-5 w-full max-w-[260px]">{preview}</div>
    </div>
  );
}

/** Tiny editorial mock of what the user sees at each step. */
function StepPreview({ index, lang }: { index: number; lang: "th" | "en" }) {
  if (index === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-card/80 p-3 text-left shadow-card">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06C755]/10 text-[#06C755]">
            <LineIcon className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="t-caption truncate font-extrabold uppercase tracking-[0.14em] text-ink">
              DearFile
            </p>
            <p className="t-caption truncate text-muted">@dearfile · OA</p>
          </div>
          <span className="t-caption rounded-full bg-[#06C755] px-2.5 py-1 font-extrabold uppercase tracking-[0.12em] text-white">
            {lang === "th" ? "เพิ่ม" : "Add"}
          </span>
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-card/80 p-3 text-left shadow-card">
        <p className="t-caption font-extrabold uppercase tracking-[0.14em] text-muted">
          {lang === "th" ? "ลิงก์เปิดแอป" : "Open link"}
        </p>
        <p className="mt-1.5 truncate font-display italic text-[14px] text-accent-deep">
          liff.line.me/dearfile
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="t-caption text-muted">LIFF</span>
          <ArrowIcon className="h-3.5 w-3.5 text-accent-deep" />
        </div>
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-dashed border-line bg-card/80 p-3 text-left shadow-card">
      <p className="t-caption flex items-center gap-1 font-extrabold uppercase tracking-[0.14em] text-postage">
        <SparkleIcon className="h-3 w-3" />
        {lang === "th" ? "AI เสนอชื่อ" : "AI suggests"}
      </p>
      <p className="mt-1.5 truncate text-[13px] text-muted line-through decoration-stitch">
        IMG_2891.jpg
      </p>
      <p className="mt-0.5 truncate font-display italic text-[14px] text-ink">
        receipt_coffee_06-5-26.jpg
      </p>
    </div>
  );
}
