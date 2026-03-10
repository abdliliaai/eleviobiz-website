import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Shield, Cpu, ClipboardCheck, Eye, MessageSquare, TrendingUp } from "lucide-react";

const points = [
  {
    icon: Shield,
    title: "CISO-Level Expertise, Without the Full-Time Cost",
    desc: "Board-ready security leadership on a flexible engagement. Pay only for what you need, when you need it.",
  },
  {
    icon: Cpu,
    title: "AI-Augmented Security Operations",
    desc: "We pair deep human expertise with cutting-edge AI tools to detect, analyze, and respond faster than traditional approaches.",
  },
  {
    icon: ClipboardCheck,
    title: "Compliance-First Methodology",
    desc: "Built-in alignment with NIST CSF, ISO 27001, SOC 2, GDPR, and industry regulations — stay audit-ready at all times.",
  },
  {
    icon: Eye,
    title: "Proactive, Not Reactive Posture",
    desc: "Continuous monitoring, threat hunting, and proactive risk management keep you ahead of adversaries — not reacting to them.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication at Every Level",
    desc: "We translate complex security into language that drives confident decisions — from the dev team to the boardroom.",
  },
  {
    icon: TrendingUp,
    title: "Proven ROI on Security Investment",
    desc: "Every recommendation is tied to measurable outcomes. We prioritize the spend that reduces the most risk and generates real value.",
  },
];

const WhySection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="why" ref={ref} className="py-28 bg-background relative overflow-hidden">
      <div className="absolute inset-0 cyber-dots opacity-[0.12]" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      {/* Right accent */}
      <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">The Difference</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground leading-[1.05]">
            Why Businesses Choose{" "}
            <span className="text-gradient">ElevioBiz</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-5 max-w-xl mx-auto">
            Not just a vendor. A dedicated security and AI partner invested in your growth and protection.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {points.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className={`group relative p-7 rounded-2xl gradient-border bg-card hover:shadow-[0_8px_40px_hsl(174_100%_50%/0.08)] transition-all duration-500 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* Large decorative number */}
              <div className="absolute bottom-4 right-5 text-[4rem] font-black text-foreground/[0.035] leading-none select-none terminal-text">
                {String(i + 1).padStart(2, "0")}
              </div>

              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors duration-300">
                  <Icon size={19} className="text-primary" />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-2.5 leading-snug pr-4">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>

              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-primary/[0.04] to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
