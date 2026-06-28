# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```powershell
npm run dev      # Next dev server on http://localhost:3001 (Turbopack, 8GB heap)
npm run build    # Production build (8GB heap)
npm start        # Serve production build on :3001
```

There is no test, lint, or typecheck script defined. `tsc --noEmit` works against the existing `tsconfig.json` if you need a TS check.

Dev/build are pinned to port 3001 and run with `NODE_OPTIONS=--max-old-space-size=8192` via `cross-env`. Don't strip the heap flag — the Tailwind v4 / Next 16 / Turbopack combo OOMs at default Node memory on this project.

## Stack

- **Next.js 16.2.6** with the App Router. Per `AGENTS.md`, this is a newer Next than most training data; check `node_modules/next/dist/docs/` before relying on remembered APIs.
- **React 19.2** — RSC by default, `"use client"` only where needed (interactivity, hooks, browser APIs).
- **Tailwind CSS v4** via `@tailwindcss/postcss`. There is no `tailwind.config.*` — all theme tokens live in `@theme { … }` inside `app/globals.css`. Adding/renaming a color or font means editing that block.
- **TypeScript strict**, path alias `@/*` → repo root.

## Architecture

This is a single-page marketing site for **DearFile**, a LINE-OA-hosted personal file locker. The whole site is one route: `app/page.tsx` stitches sections (`Hero`, `FilenameMarquee`, `About`, `Features`, `HowItWorks`, `CTA`, `Contact`) between a `Nav` and `Footer`. Each section is a component in `components/`.

Three cross-cutting pieces tie the components together:

1. **`components/lang-provider.tsx`** — a client-only React context exposing `{ lang, setLang, tr }` via `useLang()`. Default is `"th"`; falls back to `"en"` for English browsers; user choice persists in `localStorage["dearfile.lang"]`. Mounted once in `app/layout.tsx` so every client component below it reads copy through `useLang()`.

2. **`lib/copy.ts`** — single source of truth for all user-facing strings, typed as `DictShape` with `th` and `en` variants. Also exports brand constants (`LINE_OA_ID`, `LINE_OA_URL`, `CONTACT_EMAIL`). **Don't hard-code copy in components** — extend `DictShape`, add the string in both languages, and read it via `tr.*`. The Thai dictionary is the primary; English mirrors it.

3. **`app/globals.css`** — design system. Defines the warm-paper palette (`--color-paper`, `--color-ink`, `--color-accent`, `--color-postage`, etc.), the editorial type scale (`.t-eyebrow`, `.t-body`, `.t-lede`, `.t-title`, `.t-display`), keyframes, and reusable primitives (`.snap-section`, `.stitch`, `.stamp`, `.postmark`, `.marquee-track`, `.card-shine`, `.dot-pulse`). Components compose these utility classes rather than redefining the look. The Thai font (`Sarabun`) overrides the display serif (`Fraunces`) for `:lang(th)` headings — keep that override intact when adding new display type.

`components/reveal.tsx` wraps content in an `IntersectionObserver`-driven `.rise-on-view` reveal with `delay-1..5` stagger classes that match the keyframe timing in `globals.css`.

Fonts (`Sarabun`, `Fraunces`) load through `next/font/google` in `app/layout.tsx` and are exposed as `--font-sarabun` / `--font-fraunces` CSS variables consumed by `@theme`.

## Conventions worth knowing

- New sections: add a component under `components/`, expose any strings through `lib/copy.ts`, then import it in `app/page.tsx`.
- Sections that should snap on desktop scroll use `className="snap-section"` (defined in `globals.css`). The snap container is `html`, not a wrapper.
- Animations are CSS-first (keyframes + `.rise`, `.float-soft`, `.word`, etc.). Use `components/reveal.tsx` rather than rolling per-component `IntersectionObserver` logic.
- Anything Thai-vs-English layout-sensitive (e.g. hero title line breaks) should branch on `lang` from `useLang()`, as `components/hero.tsx` does.
