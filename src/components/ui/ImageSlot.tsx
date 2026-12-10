"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
  zoom?: boolean;
  imgClassName?: string;
  /** Designed fallback shown when no photograph is available or on load error. */
  children?: ReactNode;
}

export function ImageSlot({ src, alt, className, priority, zoom, imgClassName, children }: Props) {
  const [failed, setFailed] = useState(!src);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className={cn("absolute inset-0", zoom && "transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]")}>
        {(!src || failed) && children}
        {src && !failed && (
          <img
            ref={ref}
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onError={() => setFailed(true)}
            className={cn("absolute inset-0 h-full w-full object-cover", imgClassName)}
          />
        )}
      </div>
    </div>
  );
}
