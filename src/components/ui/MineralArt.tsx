/** Designed fallback for a mineral photo: a lit pile / rock cluster. */
export function MineralArt({ variant, tone, shade }: { variant: "powder" | "chunks"; tone: string; shade: string }) {
  return (
    <svg viewBox="0 0 320 260" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {variant === "powder" ? (
        <g>
          <ellipse cx="160" cy="246" rx="150" ry="14" fill="#000" opacity=".12" />
          <path d="M14 246 C 50 200 100 150 140 104 C 152 90 168 90 180 104 C 224 152 268 200 306 246 Z" fill={shade} />
          <path d="M14 246 C 50 200 100 150 140 104 C 152 90 160 88 162 92 C 150 150 120 210 100 246 Z" fill={tone} />
          <path d="M162 92 C 170 90 176 96 180 104 C 224 152 268 200 306 246 L 200 246 C 190 200 176 140 162 92 Z" fill={shade} opacity=".75" />
          <path d="M96 200 q12 -6 22 2 M190 190 q14 -6 24 4 M140 150 q8 -4 16 2" stroke={tone} strokeWidth="2" fill="none" opacity=".7" />
        </g>
      ) : (
        <g>
          <ellipse cx="160" cy="248" rx="150" ry="12" fill="#000" opacity=".1" />
          <path d="M30 246 L52 176 L96 150 L128 188 L120 246 Z" fill={tone} />
          <path d="M96 150 L128 188 L120 246 L96 210 Z" fill={shade} />
          <path d="M110 246 L132 150 L180 118 L226 156 L214 246 Z" fill={tone} />
          <path d="M180 118 L226 156 L214 246 L186 190 Z" fill={shade} />
          <path d="M206 246 L232 184 L282 170 L300 214 L292 246 Z" fill={tone} />
          <path d="M282 170 L300 214 L292 246 L262 210 Z" fill={shade} />
          <path d="M70 246 L88 214 L124 222 L132 246 Z" fill={shade} opacity=".8" />
        </g>
      )}
    </svg>
  );
}
