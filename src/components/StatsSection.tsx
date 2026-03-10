import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const stats = [
  { value: 50,   suffix: "+",   label: "Clients Protected",    desc: "Businesses secured globally" },
  { value: 500,  suffix: "+",   label: "Threats Neutralized",  desc: "Incidents prevented" },
  { value: 99,   suffix: ".9%", label: "Response SLA",         desc: "Incident response rate" },
  { value: 3,    suffix: "×",   label: "Average ROI",          desc: "Return on security spend" },
];

const StatsSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.3);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const started = useRef(false);

  useEffect(() => {
    if (!isVisible || started.current) return;
    started.current = true;
    const duration = 1800;
    const steps = 60;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const p = 1 - Math.pow(1 - Math.min(step / steps, 1), 3);
      setCounts(stats.map((s) => Math.floor(s.value * p)));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isVisible]);

  return (
    <section ref={ref} className="py-20 relative overflow-hidden border-y border-border">
      <div className="absolute inset-0 bg-gradient-dark-section" />
      <div className="absolute inset-0 cyber-grid opacity-20" />
      {/* Center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] rounded-full bg-primary/[0.06] blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-3xl overflow-hidden border border-border">
          {stats.map(({ suffix, label, desc }, i) => (
            <div
              key={label}
              className={`bg-card px-8 py-10 flex flex-col items-center text-center hover:bg-muted/20 transition-colors duration-300 group ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-4xl lg:text-5xl font-black text-gradient mb-2 terminal-text leading-none">
                {counts[i]}{suffix}
              </div>
              <div className="text-sm font-bold text-foreground mb-1">{label}</div>
              <div className="text-xs text-muted-foreground">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
