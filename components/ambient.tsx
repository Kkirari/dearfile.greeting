/**
 * Ambient — fixed background layer of slow-drifting decorative paper marks.
 * Sits below the content stack (z-0 vs. content's z-10) and ignores pointer
 * events. Each mark has its own drift tempo so they desync into a quiet,
 * living rhythm rather than a synchronised loop.
 *
 * Pure server component — no state, no hooks. Animations are CSS-only.
 */
export function Ambient() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-left dashed stamp */}
      <div className="absolute left-[6%] top-[12%] drift-a">
        <DashedCircle className="h-20 w-20 text-accent/12" />
      </div>

      {/* Top-right tiny postmark */}
      <div className="absolute right-[9%] top-[22%] drift-b">
        <DashedCircle className="h-12 w-12 text-postage/14" />
      </div>

      {/* Right-mid envelope outline */}
      <div className="absolute right-[5%] top-[58%] drift-c">
        <DashedRect className="h-16 w-24 text-stitch/40" />
      </div>

      {/* Left-mid star */}
      <div className="absolute left-[4%] top-[64%] drift-d">
        <SparkleMark className="h-8 w-8 text-accent/18" />
      </div>

      {/* Bottom-left dotted line */}
      <div className="absolute bottom-[14%] left-[10%] drift-a">
        <DottedLine className="h-px w-24 text-stitch/60" />
      </div>

      {/* Bottom-right small dashed stamp */}
      <div className="absolute bottom-[8%] right-[14%] drift-b">
        <DashedCircle className="h-14 w-14 text-accent/10" />
      </div>

      {/* Mid floating sparkle near center-right */}
      <div className="absolute right-[28%] top-[40%] drift-c">
        <SparkleMark className="h-5 w-5 text-postage/22" />
      </div>

      {/* Very subtle tiny dot pattern, top-center */}
      <div className="absolute left-1/2 top-[8%] -translate-x-1/2 drift-d">
        <DotGrid className="h-10 w-20 text-stitch/45" />
      </div>
    </div>
  );
}

function DashedCircle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="32" cy="32" r="28" strokeDasharray="4 5" />
      <circle cx="32" cy="32" r="20" strokeDasharray="2 4" opacity="0.6" />
    </svg>
  );
}

function DashedRect({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 56" className={className} fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="2" y="2" width="76" height="52" rx="4" strokeDasharray="3 4" />
      <path d="M2 6 L40 32 L78 6" strokeDasharray="2 4" opacity="0.6" />
    </svg>
  );
}

function SparkleMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2 L13.6 9.8 L21.2 11.4 L13.6 13 L12 20.8 L10.4 13 L2.8 11.4 L10.4 9.8 Z" />
    </svg>
  );
}

function DottedLine({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 1" preserveAspectRatio="none" className={className} stroke="currentColor" strokeWidth="1">
      <line x1="0" y1="0.5" x2="96" y2="0.5" strokeDasharray="2 4" />
    </svg>
  );
}

function DotGrid({ className = "" }: { className?: string }) {
  const dots = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      dots.push(<circle key={`${r}-${c}`} cx={4 + c * 8} cy={4 + r * 8} r="0.8" fill="currentColor" />);
    }
  }
  return (
    <svg viewBox="0 0 48 24" className={className} fill="none">
      {dots}
    </svg>
  );
}
