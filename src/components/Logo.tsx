import logoSrc from "@/assets/logo.png";

interface LogoProps {
  iconSize?: number;
  showWordmark?: boolean;
  textSize?: string;
}

/**
 * Renders the logo mark using the uploaded PNG as a CSS mask
 * so the brand cyan→blue gradient shows through the exact shape.
 */
const LogoMark = ({ size = 38 }: { size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      flexShrink: 0,
      background: "linear-gradient(135deg, #00e5ff 0%, #2979ff 100%)",
      WebkitMaskImage: `url(${logoSrc})`,
      WebkitMaskSize: "contain",
      WebkitMaskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskImage: `url(${logoSrc})`,
      maskSize: "contain",
      maskRepeat: "no-repeat",
      maskPosition: "center",
      filter: "drop-shadow(0 0 6px rgba(0,229,255,0.55)) drop-shadow(0 0 14px rgba(0,229,255,0.25))",
    }}
    aria-label="ElevioBiz logo"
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
          style={{ backgroundImage: "linear-gradient(135deg, #00e5ff, #2979ff)" }}
        >
          Biz
        </span>
      </span>
    )}
  </div>
);

export { LogoMark, Logo };
