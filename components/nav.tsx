"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Wordmark } from "./wordmark";
import { useLang } from "./lang-provider";
import { LINE_OA_URL } from "@/lib/copy";
import { LineIcon } from "./icons";

export function Nav() {
  const { tr, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-line/80 bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="-ml-1 rounded-md p-1 transition-opacity hover:opacity-80">
          <Wordmark size={32} />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <a href="/#features" className="t-body text-ink-soft transition-colors hover:text-ink">{tr.nav.product}</a>
          <a href="/#story" className="t-body text-ink-soft transition-colors hover:text-ink">{tr.nav.story}</a>
          <Link href="/guide" className="t-body text-ink-soft transition-colors hover:text-ink">{tr.nav.guide}</Link>
          <a href="/#contact" className="t-body text-ink-soft transition-colors hover:text-ink">{tr.nav.contact}</a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setLang(lang === "th" ? "en" : "th")}
            className="t-caption rounded-full border border-line bg-card px-3 py-1.5 font-bold text-ink-soft transition-colors hover:bg-paper-deep"
            aria-label="Toggle language"
          >
            {tr.nav.langLabel}
          </button>
          <a
            href={LINE_OA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="t-caption hidden items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 font-bold text-paper transition-transform hover:-translate-y-px sm:inline-flex"
          >
            <LineIcon className="h-3.5 w-3.5" />
            {tr.nav.addLine}
          </a>
        </div>
      </div>
    </header>
  );
}
