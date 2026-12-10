import { cn } from "@/lib/cn";

/** Organic curved section transition. `flip` mirrors it to the top edge. */
export function Wave({ fill, flip, className }: { fill: string; flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-x-0 block h-[clamp(56px,9vw,140px)] w-full", flip ? "top-0 -scale-y-100" : "bottom-0", className)}
    >
      <path d="M0 74 C 220 8 470 6 700 58 C 930 110 1180 128 1440 38 L1440 141 L0 141 Z" fill={fill} />
      <path d="M0 74 C 220 8 470 6 700 58 C 930 110 1180 128 1440 38" fill="none" stroke="#D5A66C" strokeOpacity=".35" strokeWidth="1" />
    </svg>
  );
}
