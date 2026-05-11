"use client";

import { useLang } from "./lang-provider";
import { Reveal } from "./reveal";
import { SparkleIcon, FolderIcon, ShareIcon, KeyIcon } from "./icons";

export function Features() {
  const { tr } = useLang();
  const icons = [SparkleIcon, FolderIcon, ShareIcon, KeyIcon];

  return (
    <section id="features" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <p className="t-eyebrow text-accent-deep">{tr.features.eyebrow}</p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-3 t-title text-ink">{tr.features.title}</h2>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <span className="font-display italic text-[18px] text-muted">— four small things, done well.</span>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tr.features.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
                <FeatureCard tag={item.tag} title={item.title} body={item.body} chip={item.chip} icon={<Icon className="h-5 w-5" />} index={i} />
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
}: {
  tag: string;
  title: string;
  body: string;
  chip: string;
  icon: React.ReactNode;
  index: number;
}) {
  // Alternate accent colors so the row has rhythm.
  const accentSet = [
    { bg: "bg-accent-soft",  fg: "text-accent-deep", ring: "ring-accent/20" },
    { bg: "bg-[#f6efe3]",    fg: "text-postage",     ring: "ring-postage/20" },
    { bg: "bg-[#eee9d8]",    fg: "text-[#7a6638]",   ring: "ring-[#cab47a]/30" },
    { bg: "bg-[#e6e7e2]",    fg: "text-[#4f5a4d]",   ring: "ring-[#a1aaa0]/30" },
  ][index];

  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-paper">
      <div className="flex items-center justify-between">
        <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${accentSet.bg} ${accentSet.fg} ${accentSet.ring}`}>
          {icon}
        </span>
        <span className="t-caption font-extrabold uppercase tracking-[0.18em] text-muted tnum">
          {String(index + 1).padStart(2, "0")} · {tag}
        </span>
      </div>

      <h3 className="mt-6 font-display text-[22px] font-medium leading-tight tracking-tight text-ink">{title}</h3>
      <p className="mt-3 t-body text-ink-soft">{body}</p>

      <div className="mt-6 flex items-center justify-between border-t border-dashed border-line pt-4">
        <span className="t-caption font-bold text-muted">{chip}</span>
        <span className={`inline-block h-2 w-2 rounded-full ${accentSet.bg.replace("bg-", "bg-")} ${accentSet.fg.replace("text-", "")} `} />
      </div>
    </article>
  );
}
