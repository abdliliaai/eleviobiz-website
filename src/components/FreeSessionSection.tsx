import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Check, ArrowRight } from "lucide-react";

const benefits = [
  "Personalized security risk overview",
  "AI opportunity identification",
  "Compliance gap snapshot",
  "Custom roadmap for your business",
  "Zero obligation — just real value",
  "Delivered by a certified security expert",
];

const FreeSessionSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="free-session" ref={ref} className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 cyber-dots opacity-[0.12]" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Left accent line */}
      <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>

          {/* Left — content */}
          <div>
            <p className="section-label mb-5">No Commitment Required</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground leading-[1.05] mb-6">
              Start With a Free<br />
              <span className="text-gradient">Security & AI</span><br />
              Strategy Session
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-md">
              Not sure where your biggest risks are — or where AI could add the most value? Walk away from our first call with a clear picture and a practical plan.
            </p>

            <a
              href="https://calendly.com/abdulmuqtadirkhan93"
              target="_blank" rel="noopener noreferrer"
              className="btn-shimmer inline-flex items-center gap-2.5 bg-gradient-turquoise text-primary-foreground px-8 py-4 rounded-xl font-semibold text-base hover:opacity-90 transition-opacity glow-border"
            >
              Schedule Your Free Session
              <ArrowRight size={17} />
            </a>
            <p className="text-muted-foreground text-xs mt-4">
              30 min · Zoom or Phone · Available Globally
            </p>
          </div>

          {/* Right — benefits card */}
          <div className="relative">
            {/* Glow */}
            <div className="absolute -inset-8 bg-primary/[0.04] rounded-3xl blur-[40px] pointer-events-none" />

            <div className="relative rounded-3xl border border-border bg-card p-8 gradient-border">
              {/* Card header */}
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
                <div className="w-10 h-10 rounded-xl bg-gradient-turquoise flex items-center justify-center glow-sm">
                  <Check size={18} className="text-primary-foreground" />
                </div>
                <div>
                  <div className="text-sm font-bold text-foreground">What You'll Walk Away With</div>
                  <div className="text-xs text-muted-foreground">Delivered in every free session</div>
                </div>
              </div>

              {/* Benefits list */}
              <div className="space-y-4">
                {benefits.map((b, i) => (
                  <div key={b} className={`flex items-center gap-3.5 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
                    style={{ animationDelay: `${0.1 + i * 0.07}s` }}>
                    <div className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-primary" />
                    </div>
                    <span className="text-sm text-foreground font-medium">{b}</span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-border flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-cyber-pulse" />
                <span className="text-xs text-muted-foreground terminal-text">Next available slot: This week</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeSessionSection;
