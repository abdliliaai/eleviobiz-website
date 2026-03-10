import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Shield, Bot, Users, Lightbulb, ArrowUpRight } from "lucide-react";

const workshops = [
  {
    icon: Shield,
    title: "Cybersecurity for Business Leaders",
    desc: "Understand your cyber risk landscape, make confident security decisions, and speak with authority in the boardroom.",
    duration: "Half Day",
    level: "Executive",
    color: "from-blue-500/10 to-transparent",
  },
  {
    icon: Bot,
    title: "AI Tools for Security Teams",
    desc: "Hands-on with AI-powered security platforms — threat intelligence, SOC automation, and AI-driven detection workflows.",
    duration: "Full Day",
    level: "Technical",
    color: "from-primary/10 to-transparent",
  },
  {
    icon: Users,
    title: "Security Awareness for All Staff",
    desc: "Build a human firewall through phishing simulations, social engineering defense, and incident reporting training.",
    duration: "2 Hours",
    level: "All Staff",
    color: "from-violet-500/10 to-transparent",
  },
  {
    icon: Lightbulb,
    title: "AI Strategy for Your Business",
    desc: "Discover high-impact AI opportunities, learn implementation frameworks, and avoid costly mistakes in your AI journey.",
    duration: "Half Day",
    level: "Leadership",
    color: "from-amber-500/10 to-transparent",
  },
];

const WorkshopsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="workshops" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-dark-section" />
      <div className="absolute inset-0 cyber-grid opacity-25" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <p className="section-label mb-4">Education & Training</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground leading-[1.05]">
              Workshops That<br />
              <span className="text-gradient">Empower Teams</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-base leading-relaxed max-w-sm lg:text-right">
            From C-suite briefings to hands-on technical training — we build security culture and AI fluency at every level.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {workshops.map(({ icon: Icon, title, desc, duration, level, color }, i) => (
            <div
              key={title}
              className={`group relative rounded-2xl p-7 overflow-hidden gradient-border bg-card hover:shadow-[0_8px_40px_hsl(174_100%_50%/0.08)] transition-all duration-500 cursor-default ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Bg gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              <div className="relative z-10 flex gap-5">
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gradient-turquoise group-hover:shadow-[0_0_20px_hsl(174_100%_50%/0.3)] transition-all duration-500">
                  <Icon size={20} className="text-primary group-hover:text-primary-foreground transition-colors duration-500" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-base font-bold text-foreground leading-snug">{title}</h3>
                    <ArrowUpRight size={15} className="text-muted-foreground opacity-0 group-hover:opacity-100 flex-shrink-0 mt-0.5 transition-opacity duration-300" />
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{desc}</p>

                  {/* Badges */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2.5 py-1 rounded-full border border-primary/20 bg-primary/[0.07] text-primary font-semibold terminal-text">
                      {duration}
                    </span>
                    <span className="text-[10px] px-2.5 py-1 rounded-full border border-border bg-muted text-muted-foreground font-medium terminal-text">
                      {level}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a href="https://calendly.com/abdulmuqtadirkhan93" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-primary/25 text-primary px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-primary/[0.07] transition-all duration-300">
            Enquire About a Workshop
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default WorkshopsSection;
