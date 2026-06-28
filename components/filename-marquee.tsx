"use client";

import { useLang } from "./lang-provider";
import { PhotoIcon, ReceiptIcon, DocIcon } from "./icons";

// Each entry is parsed at render time to derive a category, extension, and
// a colored "stamp" treatment. Keeps the data flat while letting the row read
// like a mini-catalogue of what the locker tends to receive.
const FILES = [
  "receipt_coffee-shop_06-5-26.jpg",
  "document_invoice-q1_22-4-26.pdf",
  "photo_event-2024_18-3-26.jpg",
  "screenshot_dashboard_11-5-26.png",
  "receipt_lunch-meeting_09-5-26.jpg",
  "document_contract-final_03-4-26.pdf",
  "photo_team-offsite_28-2-26.jpg",
  "receipt_gas-station_15-4-26.jpg",
  "document_passport-scan_05-1-26.pdf",
  "photo_birthday-2024_19-12-25.jpg",
];

// Doubled to make the marquee loop seamlessly.
const ITEMS = [...FILES, ...FILES];

type Category = "receipt" | "document" | "photo" | "screenshot";

interface FilePresentation {
  category: Category;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  /** Tailwind text/bg/ring classes for the badge — keeps the row chromatic. */
  tone: { bg: string; fg: string; ring: string };
  /** Three-letter extension chip on the right edge (PDF/JPG/PNG). */
  ext: string;
}

const TONE = {
  receipt:    { bg: "bg-[#f6efe3]",   fg: "text-postage",     ring: "ring-postage/25" },
  document:   { bg: "bg-accent-soft", fg: "text-accent-deep", ring: "ring-accent/30" },
  photo:      { bg: "bg-[#eee9d8]",   fg: "text-[#7a6638]",   ring: "ring-[#cab47a]/35" },
  screenshot: { bg: "bg-[#e6e7e2]",   fg: "text-[#4f5a4d]",   ring: "ring-[#a1aaa0]/40" },
} as const;

const ICON: Record<Category, React.ComponentType<{ className?: string }>> = {
  receipt:    ReceiptIcon,
  document:   DocIcon,
  photo:      PhotoIcon,
  screenshot: PhotoIcon,
};

const LABEL_TH: Record<Category, string> = {
  receipt:    "ใบเสร็จ",
  document:   "เอกสาร",
  photo:      "รูปถ่าย",
  screenshot: "สกรีนช็อต",
};

const LABEL_EN: Record<Category, string> = {
  receipt:    "Receipt",
  document:   "Document",
  photo:      "Photo",
  screenshot: "Screenshot",
};

function parseFile(name: string, lang: "th" | "en"): FilePresentation {
  const category = (name.split("_")[0] as Category) || "document";
  const ext = (name.split(".").pop() || "").toUpperCase();
  const label = (lang === "th" ? LABEL_TH : LABEL_EN)[category];
  return { category, label, icon: ICON[category], tone: TONE[category], ext };
}

export function FilenameMarquee() {
  const { tr, lang } = useLang();
  const label = lang === "th" ? "AI ตั้งชื่อให้คุณ" : "AI writes the names";

  return (
    <section aria-label={label} className="relative overflow-hidden border-y border-line bg-card/40 py-6">
      {/* Floating eyebrow ribbon — visually anchors the strip as "what AI does". */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
      >
        <div className="flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1 shadow-[0_2px_0_rgba(74,64,54,0.04)]">
          <span className="dot-pulse inline-block h-1.5 w-1.5 rounded-full bg-accent-deep text-accent-deep" />
          <span className="t-caption font-extrabold uppercase tracking-[0.18em] text-accent-deep">
            {lang === "th" ? "AI · ชื่อไฟล์ล่าสุด" : "AI · Recent filenames"}
          </span>
        </div>
      </div>

      {/* Soft fades on left/right edges so items don't pop in/out hard. */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-paper to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-paper to-transparent" />

      <div className="marquee-track">
        {ITEMS.map((name, i) => {
          const p = parseFile(name, lang);
          const Icon = p.icon;
          return (
            <div
              key={`${name}-${i}`}
              className="group/item flex shrink-0 items-center gap-2.5 rounded-full border border-line/70 bg-card/95 py-1.5 pl-1.5 pr-3 shadow-[0_1px_0_rgba(74,64,54,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-line hover:shadow-card"
            >
              {/* Category icon chip */}
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full ring-1 ${p.tone.bg} ${p.tone.fg} ${p.tone.ring} transition-transform duration-500 group-hover/item:-rotate-6`}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>

              {/* Category label */}
              <span className={`t-caption font-extrabold uppercase tracking-[0.14em] ${p.tone.fg}`}>
                {p.label}
              </span>

              <span aria-hidden className="text-muted/70">·</span>

              {/* The actual AI-written filename — the hero string of each item */}
              <span className="font-display italic text-[16px] text-ink">{name}</span>

              {/* Extension micro-chip */}
              <span className="t-caption rounded-md border border-line bg-paper-deep/60 px-1.5 py-px font-extrabold tracking-[0.12em] text-muted tnum">
                {p.ext}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
