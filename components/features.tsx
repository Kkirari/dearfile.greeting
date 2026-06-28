"use client";

import { useLang } from "./lang-provider";
import { Reveal } from "./reveal";
import { MaskReveal } from "./mask-reveal";
import { Tilt } from "./tilt";
import { SparkleIcon, FolderIcon, ShareIcon, KeyIcon, LineIcon } from "./icons";

export function Features() {
  const { tr, lang } = useLang();
  const icons = [SparkleIcon, FolderIcon, ShareIcon, KeyIcon];

  return (
    <section id="features" className="snap-section relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <p className="t-eyebrow text-accent-deep">{tr.features.eyebrow}</p>
            </Reveal>
            <MaskReveal delay={1} as="h2" className="mt-3 t-title text-ink">
              {tr.features.title}
            </MaskReveal>
          </div>
          <Reveal delay={2}>
            <span className="font-display italic text-[18px] text-muted">— four small things, done well.</span>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {tr.features.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.title} delay={(i + 1) as 1 | 2 | 3 | 4} className="h-full">
                <Tilt max={6} className="h-full">
                  <FeatureCard
                    tag={item.tag}
                    title={item.title}
                    body={item.body}
                    chip={item.chip}
                    icon={<Icon className="h-5 w-5" />}
                    index={i}
                    preview={<FeaturePreview index={i} lang={lang} />}
                  />
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  tag,
  title,
  body,
  chip,
  icon,
  index,
  preview,
}: {
  tag: string;
  title: string;
  body: string;
  chip: string;
  icon: React.ReactNode;
  index: number;
  preview: React.ReactNode;
}) {
  // Alternate accent colors so the row has rhythm.
  const accentSet = [
    { bg: "bg-accent-soft",  fg: "text-accent-deep", ring: "ring-accent/20" },
    { bg: "bg-[#f6efe3]",    fg: "text-postage",     ring: "ring-postage/20" },
    { bg: "bg-[#eee9d8]",    fg: "text-[#7a6638]",   ring: "ring-[#cab47a]/30" },
    { bg: "bg-[#e6e7e2]",    fg: "text-[#4f5a4d]",   ring: "ring-[#a1aaa0]/30" },
  ][index];

  return (
    <article className="card-shine card-lift group relative flex h-full flex-col rounded-3xl border border-line bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-paper sm:p-7">
      {/* Tiny corner perforation — a postage-stamp tell that whispers brand */}
      <span aria-hidden className="pointer-events-none absolute right-4 top-4 h-2 w-2 rounded-full bg-line/80" />
      <span aria-hidden className="pointer-events-none absolute right-7 top-4 h-2 w-2 rounded-full bg-line/60" />

      <div className="flex items-center justify-between">
        <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ring-1 transition-transform duration-500 group-hover:-rotate-6 ${accentSet.bg} ${accentSet.fg} ${accentSet.ring}`}>
          {icon}
        </span>
        <span className="t-caption font-extrabold uppercase tracking-[0.18em] text-muted tnum">
          {String(index + 1).padStart(2, "0")} · {tag}
        </span>
      </div>

      <h3 className="mt-6 font-display text-[22px] font-medium leading-tight tracking-tight text-ink">{title}</h3>
      <p className="mt-3 t-body text-ink-soft">{body}</p>

      {/* Mini-preview of the feature in motion */}
      <div className="mt-5">{preview}</div>

      <div className="mt-auto flex items-center justify-between border-t border-dashed border-line pt-4">
        <span className="t-caption font-bold text-muted">{chip}</span>
        <span className={`inline-block h-2 w-2 rounded-full ${accentSet.bg} ${accentSet.fg}`} />
      </div>
    </article>
  );
}

/**
 * Per-card mini-illustration. Each renders a small editorial mock of the
 * feature it represents — turns abstract bullets into something you can
 * picture.
 */
function FeaturePreview({ index, lang }: { index: number; lang: "th" | "en" }) {
  if (index === 0) {
    // AI naming — before/after filename transformation
    return (
      <div className="rounded-xl border border-dashed border-line bg-paper-deep/30 p-3">
        <p className="t-caption font-extrabold uppercase tracking-[0.14em] text-muted">
          IMG_2891.jpg
        </p>
        <div className="my-1 flex items-center gap-1.5 text-accent-deep">
          <span className="h-px flex-1 bg-stitch" />
          <SparkleIcon className="h-3 w-3" />
          <span className="h-px flex-1 bg-stitch" />
        </div>
        <p className="truncate font-display italic text-[14px] text-ink">
          receipt_coffee_06-5-26.jpg
        </p>
      </div>
    );
  }
  if (index === 1) {
    // Folders — three colored folder spines stacked
    const folders = [
      { color: "bg-postage/75",       label: lang === "th" ? "ใบเสร็จ" : "Receipts",  count: "32" },
      { color: "bg-accent-deep/75",   label: lang === "th" ? "เอกสาร"  : "Documents", count: "18" },
      { color: "bg-[#7a6638]/70",     label: lang === "th" ? "ภาพถ่าย" : "Photos",    count: "146" },
    ];
    return (
      <div className="space-y-1.5">
        {folders.map((f) => (
          <div
            key={f.label}
            className="flex items-center gap-2 rounded-md border border-line bg-paper px-2 py-1"
          >
            <span className={`h-2 w-2 rounded-sm ${f.color}`} />
            <span className="t-caption flex-1 truncate font-bold text-ink-soft">{f.label}</span>
            <span className="t-caption font-extrabold tabular-nums text-muted">{f.count}</span>
          </div>
        ))}
      </div>
    );
  }
  if (index === 2) {
    // Share — small chat bubbles with a shared file
    return (
      <div className="rounded-xl border border-dashed border-line bg-paper-deep/30 p-3">
        <div className="flex items-start gap-1.5">
          <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          <div className="flex-1 rounded-2xl rounded-tl-sm bg-accent-soft px-2.5 py-1.5">
            <p className="t-caption truncate font-bold text-accent-deep">
              📎 receipt_coffee_06-5-26.jpg
            </p>
          </div>
        </div>
        <div className="mt-1.5 flex items-start justify-end gap-1.5">
          <div className="rounded-2xl rounded-tr-sm bg-[#06C755]/15 px-2.5 py-1.5">
            <p className="t-caption font-bold text-[#0a7c3d]">
              {lang === "th" ? "ขอบคุณ!" : "Thanks!"}
            </p>
          </div>
          <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-[#06C755]" />
        </div>
      </div>
    );
  }
  // Sign-in — LINE login pill + secure tick
  return (
    <div className="rounded-xl border border-dashed border-line bg-paper-deep/30 p-3">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06C755]/12 text-[#06C755]">
          <LineIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="t-caption truncate font-extrabold text-ink">
            {lang === "th" ? "เข้าด้วย LINE" : "Sign in with LINE"}
          </p>
          <p className="t-caption truncate text-muted">
            {lang === "th" ? "ไม่ต้องตั้งรหัสใหม่" : "No new password"}
          </p>
        </div>
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#06C755]/15">
          <svg viewBox="0 0 24 24" className="h-3 w-3 text-[#0a7c3d]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l4 4 10-10" />
          </svg>
        </span>
      </div>
    </div>
  );
}
