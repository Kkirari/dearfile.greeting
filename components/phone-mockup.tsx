"use client";

import Image from "next/image";
import { useLang } from "./lang-provider";
import { FolderIcon, PhotoIcon, ReceiptIcon, DocIcon, SparkleIcon } from "./icons";

/**
 * Recreated DearFile app UI inside a phone frame.
 * Mirrors the LIFF app's home screen — header, folder rail, recent file cards.
 * Pure CSS — no real screenshot — so the marketing site stays in sync.
 */
export function PhoneMockup() {
  const { tr } = useLang();

  return (
    <div className="relative mx-auto w-[280px] sm:w-[320px]">
      {/* Floating postal hint */}
      <div className="absolute -top-4 -left-8 z-20 hidden rotate-[-8deg] sm:block">
        <div className="rounded-full border border-dashed border-postage/60 bg-paper px-3 py-1.5 shadow-paper">
          <span className="t-caption flex items-center gap-1.5 font-bold text-postage">
            <SparkleIcon className="h-3.5 w-3.5" />
            {tr.phone.aiHint}
          </span>
        </div>
      </div>

      {/* Device shell */}
      <div className="relative rounded-[44px] border border-ink/10 bg-[#1c1a18] p-2.5 shadow-[0_40px_80px_-30px_rgba(74,64,54,0.55),0_18px_40px_-22px_rgba(155,134,156,0.4)]">
        {/* Notch */}
        <div className="absolute left-1/2 top-3 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black/85" />

        {/* Screen */}
        <div className="relative h-[600px] overflow-hidden rounded-[36px] bg-paper">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-3 pb-2">
            <span className="t-caption font-bold text-ink tnum">9:41</span>
            <span className="flex items-center gap-1.5 text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-ink-soft" />
              <span className="h-1.5 w-2 rounded-sm bg-ink-soft" />
              <span className="h-2 w-3 rounded-sm border border-ink-soft" />
            </span>
          </div>

          {/* App header */}
          <div className="flex items-center justify-between border-b border-line bg-paper/95 px-5 py-3 backdrop-blur">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 overflow-hidden rounded-xl ring-1 ring-line">
                <Image src="/icon.png" alt="" width={36} height={36} className="h-full w-full object-cover" unoptimized />
              </div>
              <div>
                <p className="text-[15px] font-extrabold leading-tight text-ink">DearFile</p>
                <p className="text-[10px] leading-tight text-muted">{tr.phone.greeting}</p>
              </div>
            </div>
            <span className="rounded-full border border-line bg-card px-2.5 py-0.5 text-[10px] font-bold text-accent tnum">
              196 {tr.phone.filesLabel}
            </span>
          </div>

          {/* Folder rail */}
          <div className="no-scrollbar flex gap-2.5 overflow-x-auto px-5 pt-4 pb-3">
            {tr.phone.folders.map((f, i) => {
              const palette = [
                { bg: "bg-accent-soft", icon: "text-accent-deep" },
                { bg: "bg-[#f6efe3]",   icon: "text-postage" },
                { bg: "bg-[#eee9d8]",   icon: "text-[#7a6638]" },
              ][i];
              return (
                <div key={f.name} className="flex shrink-0 flex-col items-start gap-1.5">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-[18px] ${palette.bg} ring-1 ring-line/60`}>
                    <FolderIcon className={`h-7 w-7 ${palette.icon}`} />
                  </div>
                  <p className="w-16 truncate text-[11px] font-bold leading-tight text-ink">{f.name}</p>
                  <p className="text-[9px] font-medium leading-none text-muted">{f.count}</p>
                </div>
              );
            })}
          </div>

          {/* Recent label */}
          <div className="flex items-center justify-between px-5 pt-2 pb-2">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-muted">{tr.phone.recent}</p>
            <span className="text-[10px] font-bold text-accent">&rarr;</span>
          </div>

          {/* File cards */}
          <div className="space-y-2 px-5">
            <FileRow icon={<ReceiptIcon className="h-4 w-4 text-postage" />} name={tr.phone.files[0].name} meta={tr.phone.files[0].meta} ringClass="ring-postage/30 bg-[#f6efe3]" />
            <FileRow icon={<DocIcon className="h-4 w-4 text-accent-deep" />} name={tr.phone.files[1].name} meta={tr.phone.files[1].meta} ringClass="ring-accent/30 bg-accent-soft" />
            <FileRow icon={<PhotoIcon className="h-4 w-4 text-[#7a6638]" />} name="photo_event-2024_18-3-26.jpg" meta="JPG · 4.2 MB · 3d ago" ringClass="ring-[#cab47a]/40 bg-[#eee9d8]" />
          </div>

          {/* FAB */}
          <div className="absolute bottom-6 right-5">
            <button className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-paper shadow-[0_14px_28px_-12px_rgba(74,64,54,0.55)]">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FileRow({ icon, name, meta, ringClass }: { icon: React.ReactNode; name: string; meta: string; ringClass: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line/80 bg-card px-3 py-2.5">
      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${ringClass}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12px] font-bold text-ink">{name}</p>
        <p className="text-[10px] font-medium text-muted">{meta}</p>
      </div>
      <span className="text-muted">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 6l6 6-6 6" /></svg>
      </span>
    </div>
  );
}
