"use client";

import { useLang } from "../lang-provider";
import { MaskReveal } from "../mask-reveal";
import { Reveal } from "../reveal";
import { LineIcon, ArrowIcon, SparkleIcon, FolderIcon, ShareIcon } from "../icons";

const STEP_VISUALS = [
  { Icon: LineIcon,    tone: "text-[#06C755]", bg: "bg-[#06C755]/12" },
  { Icon: ArrowIcon,   tone: "text-accent-deep", bg: "bg-accent-soft" },
  { Icon: ShareIcon,   tone: "text-postage", bg: "bg-postage/12" },
  { Icon: SparkleIcon, tone: "text-postage", bg: "bg-postage/12" },
  { Icon: FolderIcon,  tone: "text-[#7a6638]", bg: "bg-[#eee9d8]" },
] as const;

export function GuideSteps() {
  const { tr } = useLang();
  const g = tr.guide;

  return (
    <section id="steps" className="snap-section relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 text-center">
          <Reveal>
            <p className="t-eyebrow text-accent-deep">{g.stepsEyebrow}</p>
          </Reveal>
          <MaskReveal delay={1} as="h2" className="mt-3 t-title text-ink">
            {g.stepsTitle}
          </MaskReveal>
        </div>

        <div className="space-y-16 sm:space-y-20">
          {g.steps.map((s, i) => (
            <StepBlock
              key={s.n}
              n={s.n}
              tag={s.tag}
              title={s.title}
              body={s.body}
              tips={s.tips}
              index={i}
              visual={STEP_VISUALS[i]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepBlock({
  n,
  tag,
  title,
  body,
  tips,
  index,
  visual,
}: {
  n: string;
  tag: string;
  title: string;
  body: string;
  tips: string[];
  index: number;
  visual: { Icon: React.ComponentType<{ className?: string }>; tone: string; bg: string };
}) {
  // Alternate sides so the page flows like a printed spread.
  const flip = index % 2 === 1;
  const Icon = visual.Icon;

  return (
    <article
      id={`step-${n}`}
      className={`grid scroll-mt-24 grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 ${flip ? "md:[direction:rtl]" : ""}`}
    >
      {/* Text column */}
      <div className={`md:col-span-7 ${flip ? "md:[direction:ltr]" : ""}`}>
        <Reveal>
          <div className="flex items-center gap-3">
            <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ring-line ${visual.bg} ${visual.tone}`}>
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="t-caption font-extrabold uppercase tracking-[0.16em] text-muted tnum">
                {n} · {tag}
              </p>
            </div>
          </div>
        </Reveal>

        <MaskReveal delay={1} as="h3" className="mt-5 font-display text-[28px] font-medium leading-tight tracking-tight text-ink sm:text-[32px]">
          {title}
        </MaskReveal>

        <Reveal delay={2}>
          <p className="mt-4 max-w-xl t-lede text-ink-soft">{body}</p>
        </Reveal>

        {/* Tips list — small + numbered with a postal "→" tick */}
        <Reveal delay={3}>
          <ul className="mt-6 space-y-2.5">
            {tips.map((t, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-deep">
                  <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                </span>
                <span className="t-body text-ink-soft">{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Visual column — a per-step illustration "card" using the same paper voice */}
      <div className={`md:col-span-5 ${flip ? "md:[direction:ltr]" : ""}`}>
        <Reveal delay={2}>
          <StepIllustration index={index} />
        </Reveal>
      </div>
    </article>
  );
}

/**
 * Each step gets a small editorial illustration that visualises the action.
 * Built from inline elements (no external screenshots) so it stays crisp
 * and brand-consistent with the rest of the site.
 */
function StepIllustration({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="relative mx-auto w-fit rotate-[-2deg]">
        <div aria-hidden className="absolute inset-0 -m-2 rounded-[28px] bg-paper-deep/60 stamp" />
        <div className="relative rounded-2xl border border-line bg-card p-5 shadow-card">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#06C755]/12 text-[#06C755]">
              <LineIcon className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <p className="t-strong text-ink">DearFile</p>
              <p className="t-caption text-muted">@297ybspj · OA</p>
            </div>
          </div>
          <button
            type="button"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#06C755] py-2.5 text-[14px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(6,199,85,0.6)]"
          >
            + เพิ่มเพื่อน
          </button>
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="relative mx-auto w-fit rotate-[1.5deg]">
        <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <p className="t-caption font-extrabold uppercase tracking-[0.14em] text-muted">CHAT</p>
          <div className="mt-3 max-w-[260px] rounded-2xl rounded-tl-sm bg-accent-soft px-3.5 py-2.5">
            <p className="t-body text-accent-deep">ยินดีต้อนรับ! เปิดตู้เก็บไฟล์ของคุณ ↓</p>
            <a href="#" className="mt-2 inline-flex items-center gap-1.5 font-display italic text-[14px] text-accent-deep underline decoration-dotted">
              liff.line.me/dearfile
              <ArrowIcon className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="relative mx-auto w-fit rotate-[-1deg]">
        <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <div className="space-y-2.5">
            {[
              { name: "receipt_coffee.jpg",   meta: "JPG · 1.8 MB",  tone: "bg-postage/12 text-postage" },
              { name: "invoice_q1.pdf",       meta: "PDF · 412 KB",  tone: "bg-accent-soft text-accent-deep" },
              { name: "event_photo.png",      meta: "PNG · 2.4 MB",  tone: "bg-[#eee9d8] text-[#7a6638]" },
            ].map((f) => (
              <div key={f.name} className="flex items-center gap-3 rounded-xl border border-dashed border-line bg-paper-deep/30 px-3 py-2">
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${f.tone}`}>
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M7 3.5h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1z" />
                    <path d="M14 3.5V8h4" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="t-caption truncate font-bold text-ink">{f.name}</p>
                  <p className="t-caption truncate text-muted">{f.meta}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-dashed border-line pt-3 text-muted">
            <span className="t-caption font-bold uppercase tracking-[0.14em]">UPLOADING · 3</span>
            <span className="t-caption tabular-nums">100%</span>
          </div>
        </div>
      </div>
    );
  }
  if (index === 3) {
    return (
      <div className="relative mx-auto w-fit rotate-[2deg]">
        <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <p className="t-caption flex items-center gap-1.5 font-extrabold uppercase tracking-[0.14em] text-postage">
            <SparkleIcon className="h-3.5 w-3.5" />
            AI กำลังตั้งชื่อ
          </p>
          <div className="mt-3 rounded-xl border border-dashed border-line bg-paper-deep/40 p-3">
            <p className="t-caption text-muted line-through decoration-stitch">IMG_2891.jpg</p>
            <div className="my-2 flex items-center gap-1.5 text-accent-deep">
              <span className="h-px flex-1 bg-stitch" />
              <SparkleIcon className="h-3 w-3" />
              <span className="h-px flex-1 bg-stitch" />
            </div>
            <p className="truncate font-display italic text-[16px] text-ink">
              receipt_coffee-shop_06-5-26.jpg
            </p>
          </div>
          <div className="mt-3 flex justify-end gap-2">
            <button type="button" className="t-caption rounded-full border border-line bg-paper px-3 py-1.5 font-bold text-ink-soft">แก้ไข</button>
            <button type="button" className="t-caption rounded-full bg-ink px-3 py-1.5 font-bold text-paper">ใช้ชื่อนี้</button>
          </div>
        </div>
      </div>
    );
  }
  // index === 4 — folders + share
  return (
    <div className="relative mx-auto w-fit -rotate-[1.5deg]">
      <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
        <p className="t-caption font-extrabold uppercase tracking-[0.14em] text-muted">โฟลเดอร์</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { color: "bg-postage/75",       label: "ใบเสร็จ" },
            { color: "bg-accent-deep/75",   label: "เอกสาร" },
            { color: "bg-[#7a6638]/70",     label: "ภาพถ่าย" },
          ].map((f) => (
            <div key={f.label} className="flex flex-col items-center rounded-lg border border-line bg-paper-deep/30 px-2 py-3">
              <span className={`h-6 w-6 rounded ${f.color}`} />
              <span className="mt-1.5 t-caption font-bold text-ink-soft">{f.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl border border-dashed border-line bg-paper-deep/30 px-3 py-2 text-ink-soft">
          <span className="t-caption flex items-center gap-1.5 font-bold">
            <ShareIcon className="h-3.5 w-3.5" /> แชร์กลับเข้าแชต
          </span>
          <ArrowIcon className="h-3.5 w-3.5" />
        </div>
      </div>
    </div>
  );
}
