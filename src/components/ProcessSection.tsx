import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Search, FileText, Rocket, Activity } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Search,
    title: "Assess",
    desc: "We audit your current security posture, identify vulnerabilities, and evaluate your readiness for AI adoption.",
  },
  {
    num: "02",
    icon: FileText,
    title: "Strategize",
    desc: "We build a tailored security roadmap and AI adoption plan aligned to your business goals and risk appetite.",
  },
  {
    num: "03",
    icon: Rocket,
    title: "Implement",
    desc: "We deploy security controls, integrate AI tooling, and run training programs across your organization.",
  },
  {
    num: "04",
    icon: Activity,
    title: "Monitor",
    desc: "Continuous threat monitoring, quarterly reviews, and ongoing optimization keep you ahead of evolving risks.",
  },
];

const ProcessSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-dark-section" />
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] rounded-full bg-primary/[0.04] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="section-label mb-4">How We Work</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground leading-[1.05]">
            Your Journey to a <span className="text-gradient">Secure Future</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-[3.25rem] left-[12.5%] right-[12.5%] h-px">
            <div className="w-full h-full bg-gradient-to-r from-primary/30 via-primary/10 to-primary/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0 animate-gradient" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map(({ num, icon: Icon, title, desc }, i) => (
              <div
                key={num}
                className={`relative flex flex-col items-center text-center ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                {/* Step circle */}
                <div className="relative mb-6">
                  <div className="w-[4.5rem] h-[4.5rem] rounded-full border border-border bg-card flex items-center justify-center relative z-10 group-hover:border-primary/50 transition-colors">
                    <Icon size={22} className="text-primary" />
                  </div>
                  {/* Number badge */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center z-20">
                    <span className="text-[9px] font-black text-primary-foreground terminal-text">{i + 1}</span>
                  </div>
                  {/* Ring */}
                  <div className="absolute inset-0 rounded-full border border-primary/15 scale-[1.25]" />
                </div>

                {/* Step number label */}
                <div className="section-label text-[9px] text-muted-foreground mb-2">{num}</div>

                <h3 className="text-xl font-black text-foreground mb-3 tracking-tight">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="https://calendly.com/abdulmuqtadirkhan93"
            target="_blank" rel="noopener noreferrer"
            className="btn-shimmer inline-flex items-center gap-2 bg-gradient-turquoise text-primary-foreground px-8 py-3.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity glow-sm"
          >
            Start with Step 1 — Free Assessment
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
