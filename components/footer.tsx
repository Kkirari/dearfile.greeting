"use client";

import Link from "next/link";
import { useLang } from "./lang-provider";
import { Wordmark } from "./wordmark";

export function Footer() {
  const { tr } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-paper-deep/40">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-5">
          <Wordmark size={32} />
          <span className="hidden h-6 w-px bg-line sm:block" />
          <p className="hidden t-caption text-muted sm:block">{tr.footer.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="/#features" className="t-caption font-bold text-ink-soft transition-colors hover:text-ink">{tr.nav.product}</a>
          <a href="/#story" className="t-caption font-bold text-ink-soft transition-colors hover:text-ink">{tr.nav.story}</a>
          <Link href="/guide" className="t-caption font-bold text-ink-soft transition-colors hover:text-ink">{tr.nav.guide}</Link>
          <a href="/#contact" className="t-caption font-bold text-ink-soft transition-colors hover:text-ink">{tr.nav.contact}</a>
        </div>

        <p className="t-caption text-muted tnum">© {year} DearFile · {tr.footer.rights}</p>
      </div>
    </footer>
  );
}
