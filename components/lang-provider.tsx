"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dict, type Dict, type Lang } from "@/lib/copy";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: Dict };
const LangCtx = createContext<Ctx | null>(null);

const KEY = "dearfile.lang";

export function LangProvider({ children }: { children: ReactNode }) {
  // Thai-first audience — defaults to TH; clients can override via localStorage.
  const [lang, setLangState] = useState<Lang>("th");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY) as Lang | null;
      if (saved === "th" || saved === "en") setLangState(saved);
      else {
        // Fall back to browser preference if it begins with "en".
        const nav = (navigator.language || "").toLowerCase();
        if (nav.startsWith("en")) setLangState("en");
      }
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem(KEY, lang); } catch {}
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);

  return (
    <LangCtx.Provider value={{ lang, setLang, tr: dict[lang] }}>
      {children}
    </LangCtx.Provider>
  );
}

export function useLang(): Ctx {
  const ctx = useContext(LangCtx);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
