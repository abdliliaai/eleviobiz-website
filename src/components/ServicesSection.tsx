import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Shield, Search, Bot, Compass, GraduationCap, AlertOctagon, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Shield,
    tag: "Flagship",
    title: "vCISO as a Service",
    desc: "Gain a seasoned Chief Information Security Officer on-demand. Strategic leadership, policy development, risk management, and board reporting — without the full-time hire.",
    wide: true,
    accent: true,
    id: "vciso",
  },
  {
    icon: Search,
    tag: "Assessment",
    title: "Security Assessment & Audits",
    desc: "Vulnerability assessments, penetration testing, and compliance gap analysis against NIST, ISO 27001, SOC 2, and GDPR.",
    wide: false,
  },
  {
    icon: Bot,
    tag: "AI + Security",
    title: "AI-Powered Security Ops",
    desc: "AI-augmented threat detection, SOC automation, and intelligent defense against advanced persistent threats.",
    wide: false,
  },
  {
    icon: Compass,
    tag: "AI Consulting",
    title: "AI Strategy & Advisory",
    desc: "Identify high-ROI AI opportunities, build your adoption roadmap, and implement solutions safely and responsibly.",
    wide: false,
  },
  {
    icon: GraduationCap,
    tag: "Training",
    title: "Security Awareness Training",
    desc: "Transform your workforce into your strongest line of defense with phishing simulations and role-based programs.",
    wide: false,
  },
  {
    icon: AlertOctagon,
    tag: "Response",
    title: "Incident Response Planning",
    desc: "Prepare, detect, contain, and recover from breaches with a tested playbook that minimizes downtime and liability.",
    wide: true,
    id: "incident-response",
  },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" ref={ref} className="py-28 bg-background relative overflow-hidden">
      <div className="absolute inset-0 cyber-dots opacity-[0.15]" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="section-label mb-4">What We Do</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground leading-[1.05] mb-5">
            End-to-End Security &<br />
            <span className="text-gradient">AI Services</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From strategic CISO leadership to hands-on AI implementation — one trusted partner for everything.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map(({ icon: Icon, tag, title, desc, wide, accent, id }, i) => (
            <div
              key={title}
              id={id}
              className={`group relative rounded-2xl p-7 overflow-hidden cursor-default transition-all duration-500
                gradient-border hover:shadow-[0_8px_60px_hsl(174_100%_50%/0.1)]
                ${wide ? "lg:col-span-1" : ""}
                ${accent ? "bg-gradient-to-br from-primary/[0.08] to-card" : "bg-card"}
                ${isVisible ? "animate-fade-in-up" : "opacity-0"}
              `}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              {/* Number */}
              <div className="absolute top-5 right-5 text-[3.5rem] font-black text-foreground/[0.04] leading-none select-none terminal-text">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Tag */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-primary/20 bg-primary/[0.06] mb-5">
                <span className="section-label text-[9px]">{tag}</span>
              </div>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all duration-500
                ${accent
                  ? "bg-gradient-turquoise shadow-[0_0_20px_hsl(174_100%_50%/0.35)]"
                  : "bg-primary/10 group-hover:bg-gradient-turquoise group-hover:shadow-[0_0_20px_hsl(174_100%_50%/0.3)]"
                }`}>
                <Icon size={20} className={accent ? "text-primary-foreground" : "text-primary group-hover:text-primary-foreground"} />
              </div>

              <h3 className="text-base font-bold text-foreground mb-2 pr-8">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>

              {/* Arrow */}
              <div className="mt-5 flex items-center gap-1.5 text-primary text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more <ArrowUpRight size={13} />
              </div>

              {/* Hover glow overlay */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-primary/[0.04] via-transparent to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
