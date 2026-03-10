import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight, Mail } from "lucide-react";

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-28 relative overflow-hidden">
      {/* Dark bg with mesh */}
      <div className="absolute inset-0 bg-gradient-dark-section" />
      <div className="absolute inset-0 cyber-grid-animated opacity-40" />

      {/* Large glow orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/[0.07] blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-600/[0.06] blur-[120px] pointer-events-none" />

      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className={`max-w-5xl mx-auto px-6 relative z-10 text-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>

        {/* Label */}
        <p className="section-label mb-6">Take Action Today</p>

        {/* Headline */}
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] mb-8">
          <span className="text-foreground">Don't Wait</span><br />
          <span className="text-gradient">For a Breach.</span>
        </h2>

        <p className="text-muted-foreground text-xl leading-relaxed max-w-2xl mx-auto mb-12">
          Every day without a security strategy is a day of unnecessary risk. Let's build your cyber defense and AI roadmap — starting with a free, no-obligation call.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href="https://calendly.com/abdulmuqtadirkhan93"
            target="_blank" rel="noopener noreferrer"
            className="btn-shimmer inline-flex items-center gap-3 bg-gradient-turquoise text-primary-foreground px-10 py-4.5 py-[1.125rem] rounded-xl font-bold text-lg hover:opacity-90 transition-opacity glow-lg"
          >
            Book Your Free Strategy Call
            <ArrowRight size={20} />
          </a>
          <a
            href="mailto:hello@eleviobiz.com"
            className="inline-flex items-center gap-2 border border-border text-foreground px-8 py-[1.125rem] rounded-xl font-semibold text-base hover:border-primary/30 hover:text-primary transition-all duration-300"
          >
            <Mail size={17} />
            hello@eleviobiz.com
          </a>
        </div>

        {/* Trust line */}
        <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground terminal-text flex-wrap">
          {["Free 30-min consultation", "No contracts", "No pressure", "Available globally"].map((t, i) => (
            <span key={t} className="flex items-center gap-2">
              {i > 0 && <span className="w-1 h-1 rounded-full bg-border" />}
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
