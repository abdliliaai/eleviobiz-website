import logoSrc from "@/assets/logo.png";

interface LogoProps {
  iconSize?: number;
  showWordmark?: boolean;
  textSize?: string;
}

/**
 * The uploaded logo has a white background + red mark.
 * Strategy:
 *   1. invert(1)       → white bg becomes black, red mark becomes cyan
 *   2. mix-blend-mode:screen → black becomes transparent on the dark site bg
 *   3. saturate + drop-shadow → vivid cyan colour + neon glow
 */
const LogoMark = ({ size = 38 }: { size?: number }) => (
  <img
    src={logoSrc}
    alt="ElevioBiz"
    style={{
      height: size,
      width: "auto",
      display: "block",
      flexShrink: 0,
      filter:
        "invert(1) saturate(1.6) hue-rotate(170deg) brightness(1.15) " +
        "drop-shadow(0 0 6px rgba(0,229,255,0.7)) " +
        "drop-shadow(0 0 18px rgba(0,229,255,0.35))",
      mixBlendMode: "screen",
    }}
  />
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
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage: "linear-gradient(135deg, #00e5ff, #2979ff)",
          }}
        >
          Biz
        </span>
      </span>
    )}
  </div>
);

export { LogoMark, Logo };
