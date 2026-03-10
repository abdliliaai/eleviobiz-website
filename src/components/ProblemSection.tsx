import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Lock, Brain, FileWarning, TrendingUp } from "lucide-react";

const threats = [
  {
    icon: Lock,
    stat: "4.88M",
    statLabel: "avg. breach cost",
    title: "Ransomware & Data Breaches",
    desc: "One incident can cost millions and permanently damage customer trust.",
  },
  {
    icon: Brain,
    stat: "300%",
    statLabel: "rise in AI-driven attacks",
    title: "AI-Powered Threats",
    desc: "Adversaries now automate attacks and craft hyper-targeted phishing at machine speed.",
  },
  {
    icon: FileWarning,
    stat: "€20M+",
    statLabel: "max GDPR fine",
    title: "Compliance & Regulatory Risk",
    desc: "GDPR, HIPAA, ISO 27001 non-compliance means massive fines and lost enterprise deals.",
  },
];

const ProblemSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-28 bg-background relative overflow-hidden">
      <div className="absolute inset-0 cyber-dots opacity-[0.12]" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="section-label mb-5">The Threat Reality</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground leading-[1.05] mb-7">
              The Cyber Threat<br />
              Landscape Never<br />
              <span className="text-gradient">Sleeps.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-md">
              Most growing businesses lack dedicated security leadership — leaving critical decisions to people without the expertise to make them. That's a gap attackers are eager to exploit.
            </p>

            {/* Solution callout */}
            <div className="p-6 rounded-2xl border border-primary/20 bg-primary/[0.05] backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp size={18} className="text-primary flex-shrink-0" />
                <span className="text-sm font-bold text-foreground">The ElevioBiz Difference</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We provide <span className="text-primary font-semibold">enterprise-grade security leadership</span> and AI strategy tailored to your size, budget, and industry — so you can focus on growing your business.
              </p>
            </div>
          </div>

          {/* Right — threat cards */}
          <div className="space-y-4">
            {threats.map(({ icon: Icon, stat, statLabel, title, desc }, i) => (
              <div
                key={title}
                className={`group flex gap-5 p-6 rounded-2xl gradient-border bg-card hover:shadow-[0_4px_40px_hsl(0_80%_55%/0.06)] transition-all duration-500 ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${0.15 + i * 0.12}s` }}
              >
                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0 group-hover:bg-destructive/15 transition-colors">
                  <Icon size={19} className="text-destructive" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-foreground mb-1">{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                </div>

                {/* Stat */}
                <div className="text-right flex-shrink-0 hidden sm:block">
                  <div className="text-xl font-black text-destructive terminal-text">{stat}</div>
                  <div className="text-[10px] text-muted-foreground leading-tight">{statLabel}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
