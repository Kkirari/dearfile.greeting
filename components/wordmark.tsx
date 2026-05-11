import Image from "next/image";

export function Wordmark({ size = 36 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className="relative inline-flex items-center justify-center rounded-[12px] overflow-hidden ring-1 ring-line shadow-[0_4px_14px_-6px_rgba(74,64,54,0.35)]"
        style={{ width: size, height: size }}
      >
        <Image src="/icon.png" alt="" width={size} height={size} className="h-full w-full object-cover" priority />
      </span>
      <span className="flex items-baseline gap-[3px] leading-none">
        <span className="font-display text-[20px] font-medium tracking-[-0.025em] text-ink">Dear</span>
        <span className="font-display italic text-[20px] tracking-[-0.025em] text-accent">File</span>
      </span>
    </div>
  );
}
