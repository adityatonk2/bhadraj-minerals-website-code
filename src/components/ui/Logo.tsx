import Link from "next/link";
import { assets } from "@/config/assets";
import { cn } from "@/lib/cn";

export function LogoMark({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} fill="none" aria-hidden="true">
      <path d="M2 38 L24 8 L33 21 L40 12 L62 38 Z" fill="#D5A66C" opacity=".95" />
      <path d="M24 8 L33 21 L28 38 L2 38 Z" fill="#F2E9E0" opacity=".9" />
      <path d="M40 12 L62 38 L44 38 L36 26 Z" fill="#B7ADA2" opacity=".85" />
    </svg>
  );
}

export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <Link href="/" aria-label="Bhadraj Minerals — home" className={cn("inline-flex shrink-0 items-center", className)}>
      <img
        src={assets.primaryLogo}
        alt="Bhadraj Minerals — Pure Minerals. Infinite Possibilities."
        width={1774}
        height={887}
        decoding="async"
        className={cn(
          "w-auto select-none object-contain brightness-[0.94] contrast-[1.22] mix-blend-lighten [mask-image:radial-gradient(ellipse_80%_56%_at_50%_50%,black_52%,transparent_88%)]",
          size === "lg" ? "h-24 sm:h-28" : "h-14 sm:h-16",
        )}
      />
    </Link>
  );
}
