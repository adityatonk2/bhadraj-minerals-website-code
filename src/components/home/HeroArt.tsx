/** Layered cinematic mountain composition used until /images/hero-mountains.jpg is supplied. */
export function HeroArt() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1b29" />
          <stop offset=".45" stopColor="#3b4655" />
          <stop offset=".8" stopColor="#a58f84" />
          <stop offset="1" stopColor="#d8bf9f" />
        </linearGradient>
        <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2E9E0" stopOpacity="0" />
          <stop offset="1" stopColor="#F2E9E0" stopOpacity=".55" />
        </linearGradient>
        <linearGradient id="far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8d99aa" />
          <stop offset="1" stopColor="#4a5666" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#sky)" />
      <g data-layer="0.05">
        <path d="M280 560 L520 390 L640 440 L870 250 L960 196 L1070 262 L1200 300 L1440 250 L1440 700 L280 700 Z" fill="url(#far)" />
        <path d="M900 252 L960 196 L1030 244 L992 262 L962 240 L930 268 Z M520 390 L572 352 L620 424 L580 410 Z" fill="#eef1f5" opacity=".92" />
        <path d="M960 196 L1070 262 L1010 330 L985 262 Z" fill="#2f3b4b" opacity=".35" />
      </g>
      <g data-layer="0.1">
        <path d="M0 590 L200 480 L400 570 L650 500 L900 590 L1200 510 L1440 580 L1440 760 L0 760 Z" fill="#26323f" />
        <rect y="560" width="1440" height="200" fill="url(#mist)" opacity=".5" />
      </g>
      <g data-layer="0.18">
        <path d="M0 720 L180 650 L380 700 L560 690 L700 740 L760 900 L0 900 Z" fill="#141c25" />
        <path d="M1000 760 L1200 700 L1320 730 L1440 680 L1440 900 L980 900 Z" fill="#141c25" />
      </g>
      <g data-layer="0.28">
        <ellipse cx="1030" cy="742" rx="330" ry="34" fill="#000" opacity=".35" />
        <path d="M800 690 L850 520 L930 430 L1010 340 L1130 420 L1250 530 L1280 650 L1180 720 L930 730 Z" fill="#e6dccf" />
        <path d="M850 520 L930 430 L1010 340 L1050 470 L960 560 Z" fill="#fbf6ee" />
        <path d="M1010 340 L1130 420 L1110 520 L1050 470 Z" fill="#d3c8b9" />
        <path d="M960 560 L1050 470 L1110 520 L1090 650 L1000 690 Z" fill="#efe6da" />
        <path d="M1110 520 L1250 530 L1280 650 L1180 720 L1090 650 Z" fill="#b9ad9d" />
        <path d="M800 690 L850 520 L960 560 L1000 690 L930 730 Z" fill="#cfc3b3" />
        <path d="M930 430 L1010 340 L1000 400 Z M1130 420 L1250 530 L1200 500 Z" fill="#fff" opacity=".6" />
        <path d="M520 770 L700 700 L860 730 L1040 706 L1240 744 L1440 700 L1440 900 L520 900 Z" fill="#10171f" />
        <path d="M600 790 L760 744 L900 770 L1000 748 L1000 900 L600 900 Z" fill="#1d2833" opacity=".9" />
      </g>
      <rect y="640" width="1440" height="260" fill="url(#mist)" />
    </svg>
  );
}
