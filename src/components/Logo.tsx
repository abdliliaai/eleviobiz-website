interface LogoProps {
  iconSize?: number;
  showWordmark?: boolean;
  textSize?: string;
}

const LogoMark = ({ size = 38 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="ElevioBiz logo mark"
  >
    <defs>
      <linearGradient id="eb-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00e5ff" />
        <stop offset="100%" stopColor="#2979ff" />
      </linearGradient>
      <linearGradient id="eb-shield-fill" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#2979ff" stopOpacity="0.06" />
      </linearGradient>
      <filter id="eb-glow">
        <feGaussianBlur stdDeviation="1.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* ── Shield body ── */}
    <path
      d="M20 2 L36 8.5 L36 22 Q36 32 20 38 Q4 32 4 22 L4 8.5 Z"
      fill="url(#eb-shield-fill)"
    />
    {/* ── Shield border ── */}
    <path
      d="M20 2 L36 8.5 L36 22 Q36 32 20 38 Q4 32 4 22 L4 8.5 Z"
      stroke="url(#eb-grad)"
      strokeWidth="1.25"
      fill="none"
      filter="url(#eb-glow)"
    />

    {/* ── Circuit "E" mark ──
        Spine: x=13, y=12→28
        Top bar:    y=12, x=13→27  →  node at 27
        Middle bar: y=20, x=13→23  →  node at 23
        Bottom bar: y=28, x=13→27  →  node at 27
    ── */}

    {/* Vertical spine */}
    <line x1="13" y1="12" x2="13" y2="28"
      stroke="url(#eb-grad)" strokeWidth="2" strokeLinecap="round"
      filter="url(#eb-glow)" />

    {/* Top bar */}
    <line x1="13" y1="12" x2="27" y2="12"
      stroke="url(#eb-grad)" strokeWidth="2" strokeLinecap="round"
      filter="url(#eb-glow)" />
    {/* Top-bar endpoint node */}
    <circle cx="27" cy="12" r="2.2" fill="url(#eb-grad)" filter="url(#eb-glow)" />

    {/* Middle bar (shorter = classic E proportion) */}
    <line x1="13" y1="20" x2="23" y2="20"
      stroke="url(#eb-grad)" strokeWidth="2" strokeLinecap="round"
      filter="url(#eb-glow)" />
    {/* Mid-bar endpoint node */}
    <circle cx="23" cy="20" r="2.2" fill="url(#eb-grad)" filter="url(#eb-glow)" />

    {/* Bottom bar */}
    <line x1="13" y1="28" x2="27" y2="28"
      stroke="url(#eb-grad)" strokeWidth="2" strokeLinecap="round"
      filter="url(#eb-glow)" />
    {/* Bottom-bar endpoint node */}
    <circle cx="27" cy="28" r="2.2" fill="url(#eb-grad)" filter="url(#eb-glow)" />

    {/* Spine-corner accent dots */}
    <circle cx="13" cy="12" r="1.6" fill="url(#eb-grad)" />
    <circle cx="13" cy="28" r="1.6" fill="url(#eb-grad)" />
  </svg>
);

const Logo = ({
  iconSize = 38,
  showWordmark = true,
  textSize = "text-[1.15rem]",
}: LogoProps) => (
  <div className="flex items-center gap-3 select-none">
    <LogoMark size={iconSize} />
    {showWordmark && (
      <span className={`font-black tracking-tight leading-none ${textSize}`}>
        <span className="text-foreground">Elevio</span>
        <span className="bg-clip-text text-transparent"
          style={{ backgroundImage: "linear-gradient(135deg,#00e5ff,#2979ff)" }}>
          Biz
        </span>
      </span>
    )}
  </div>
);

export { LogoMark, Logo };
