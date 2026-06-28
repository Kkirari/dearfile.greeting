# UI Animation Polish Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Make the site feel more alive, refined, and beautiful through animation polish while preserving the current warm editorial style.

**Architecture:**
- Refine existing CSS animation and interaction motion in `app/globals.css` and selected components.
- Keep changes small, composable, and compatible with reduced-motion.
- Avoid adding libraries; use current Tailwind v4 + CSS fragment approach.

**Tech Stack:**
- Next.js 16 + React 19
- Tailwind v4 with custom CSS classes/fragments in `app/globals.css`
- Existing reveal primitives in `components/reveal.tsx`, `components/mask-reveal.tsx`

---
## Current context

Checked files:
- `app/globals.css` — design tokens, keyframes, easing, `rise`, `rise-on-view`, `mask-reveal`, hover states
- `components/reveal.tsx` — toggles `rise-on-view`
- `components/mask-reveal.tsx` — toggles `mask-reveal`
- `components/ambient.tsx` — background drift marks
- `components/section-scroller.tsx` — scroll/navigation animation driver
- Multiple section components use repeated `duration-500`, same hover lift

---
## Proposed approach

### 1. Standardize easing and duration
- Define shorter shared motion for micro-interactions and keep long motion for hero/CTA.
- Add `--ease-bounce-soft` or similar if supported, else tune cubic-bezier.

### 2. Improve reveal quality
- Add `scale(0.98)` to `mask-reveal` for more settling feel.
- Add subtle opacity gradient variation to `rise-on-view` so it is not a single trajectory.

### 3. Card and button micro-interactions
- Add `active:scale-[0.98]` to primary buttons.
- Add `hover:shadow` and `will-change` tuning to cards.
- Introduce subtle rotate yaw effect on hover for cards.

### 4. Ambient refinement
- Slightly vary drift timing/easing so marks desync better.

### 5. Scroll interaction
- Ensure section transitions feel softer by tuning `easeInOutCubic` in `section-scroller.tsx`.

---
## Step-by-step plan

### Task 1: Add shared animation token helpers in globals.css
**Objective:** Add compact animation helpers for micro vs macro motion.

**Files:**
- Modify: `app/globals.css:1-120`

**Step 1:** Read current easing blocks in `globals.css`.

**Step 2:** Patch in new helper classes:
```css
.micro-rise {
  transition: transform .35s cubic-bezier(.25,.8,.25,1.2), opacity .35s ease;
}
.micro-fade {
  transition: opacity .4s ease, transform .4s ease;
}
.card-lift {
  transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s ease;
  will-change: transform;
}
```

**Step 3:** Verify with `npm run build`.

**Step 4:** Commit:
```bash
git add app/globals.css
git commit -m "feat(ui): add micro animation helpers"
```

### Task 2: Refine Reveal/MaskReveal primitives
**Objective:** Keep rollout DRY by updating shared components instead of per-section edits.

**Files:**
- Modify: `components/reveal.tsx`, `components/mask-reveal.tsx`

**Step 1:** In `components/mask-reveal.tsx:31`, update classes from:
```tsx
className={`mask-reveal ${delayCls} ${className}`}
```
to:
```tsx
className={`mask-reveal mask-reveal--settled ${delayCls} ${className}`}
```

**Step 2:** In `components/reveal.tsx:24`, update classes from:
```tsx
className={`rise-on-view ${delayCls} ${className}`}
```
to:
```tsx
className={`rise-on-view rise-on-view--micro ${delayCls} ${className}`}
```

**Step 3:** Add corresponding CSS to `app/globals.css`:
```css
.rise-on-view--micro {
  transition: opacity .55s var(--ease-out-expo), transform .55s var(--ease-out-expo);
}
.mask-reveal--settled {
  transition:
    opacity 1.05s var(--ease-out-expo),
    transform 1.05s var(--ease-out-expo),
    filter 1.05s var(--ease-out-expo);
  transform: translateY(30px) scale(0.985);
  opacity: 0;
  filter: blur(10px);
}
.mask-reveal--settled.in-view {
  transform: translateY(0) scale(1);
  opacity: 1;
  filter: blur(0);
}
```

**Step 4:** Run `npm run build`.

**Step 5:** Commit:
```bash
git add components/reveal.tsx components/mask-reveal.tsx app/globals.css
git commit -m "feat(ui): improve reveal feel"
```

### Task 3: Polish card hover and active states
**Objective:** Improve tactile feel of buttons/cards without altering layout.

**Files:**
- Modify: `components/features.tsx`, `components/contact.tsx`, `components/how-it-works.tsx`, `components/hero.tsx`

**Step 1:** Add active states:
```tsx
className="... active:scale-[0.98] active:transition-transform"
```
to primary buttons in `components/hero.tsx:129-136` and `components/cta.tsx:59-68`.

**Step 2:** Add `card-lift` and `hover:shadow-paper` to:
- `components/features.tsx:81`
- `components/contact.tsx:79`
- `components/how-it-works.tsx:112`

**Step 3:** Run `npm run build`.

**Step 4:** Commit:
```bash
git add components/features.tsx components/contact.tsx components/how-it-works.tsx components/hero.tsx
git commit -m "feat(ui): polish card and button micro-interactions"
```

### Task 4: Soften section scroll motion
**Objective:** Make section glides feel smoother.

**Files:**
- Modify: `components/section-scroller.tsx:10-20`

**Step 1:** Update easing comment + swap to a slightly softer cubic curve:
```ts
const easeInOutCubic = (t: number) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
```
to:
```ts
const easeSectionScroll = (t: number) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? 3.5 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2.05;
};
```

**Step 2:** Update usages.

**Step 3:** Run build.

**Step 4:** Commit.

### Task 5: Validate behavior
**Objective:** Confirm runtime behavior and preserve accessibility.

**Files:**
- None

**Step 1:** Run `npm run build`.

**Step 2:** Run `npm run dev` and manually verify:
- Scroll advances sections with smooth glide
- Card hover/active feels smooth
- Headline reveals settle instead of popping
- Reduced motion still works

**Step 3:** Commit:
```bash
git commit -m "chore(ui): animation polish validation"
```

---
## Tests / validation
- Build must pass: `npm run build`
- Visual check in browser for animation quality
- Confirm reduced motion via OS setting toggles minimal animations

## Risks, tradeoffs, and open questions
- Some custom easing tweaks may feel subjective; stick to small deltas and keep reversibility by preserving original values in comments.
- Re-tuned reveals could conflict with guide page components; do not break existing Guides sections.
- If motion feels too soft on low-end devices, add `forced-colors` and hardware-accelerated hints cautiously (`transform: translateZ(0)` only where necessary).
