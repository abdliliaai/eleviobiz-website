import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, ChevronRight } from "lucide-react";
import { Logo } from "@/components/Logo";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "vCISO", href: "#vciso" },
    { label: "Workshops", href: "#workshops" },
    { label: "Why Us", href: "#why" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass-nav" : "bg-transparent"} py-4`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="hover:opacity-90 transition-opacity">
          <Logo iconSize={36} textSize="text-[1.15rem]" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-white/[0.05] transition-all duration-200">
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="mailto:hello@eleviobiz.com"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </a>
          <a href="https://calendly.com/abdulmuqtadirkhan93" target="_blank" rel="noopener noreferrer"
            className="btn-shimmer bg-gradient-turquoise text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 glow-sm">
            Free Assessment
            <ArrowRight size={14} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden w-9 h-9 rounded-lg border border-border flex items-center justify-center text-foreground hover:bg-white/5 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-nav mt-0 mx-4 rounded-2xl p-5 space-y-1 animate-fade-in-up border border-border mt-2">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground font-medium hover:bg-white/[0.05] transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {l.label}
            </a>
          ))}
          <div className="pt-2">
            <a href="https://calendly.com/abdulmuqtadirkhan93" target="_blank" rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="block btn-shimmer bg-gradient-turquoise text-primary-foreground px-5 py-3 rounded-xl text-sm font-semibold text-center">
              Book Free Assessment
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

/* ── Terminal Mockup ─────────────────────────────── */
const TerminalMockup = () => {
  const lines = [
    { delay: 0,    type: "cmd",     content: "elevio-scan --target prod --audit" },
    { delay: 400,  type: "info",    content: "Initializing threat assessment..." },
    { delay: 900,  type: "pass",    content: "✓  Firewall rules            PASS" },
    { delay: 1300, type: "pass",    content: "✓  MFA enforcement           PASS" },
    { delay: 1700, type: "pass",    content: "✓  Data encryption at rest   PASS" },
    { delay: 2100, type: "warn",    content: "⚠  Patch management          3 PENDING" },
    { delay: 2600, type: "fail",    content: "✗  CVE-2024-4577             CRITICAL" },
    { delay: 3100, type: "divider", content: "" },
    { delay: 3200, type: "score",   content: "Security Score: 78 / 100" },
  ];

  const [visible, setVisible] = useState<number[]>([]);

  useEffect(() => {
    lines.forEach((_, i) => {
      setTimeout(() => setVisible((prev) => [...prev, i]), lines[i].delay + 600);
    });
  }, []);

  const colorMap: Record<string, string> = {
    cmd:     "text-primary terminal-text",
    info:    "text-muted-foreground terminal-text",
    pass:    "text-emerald-400 terminal-text",
    warn:    "text-amber-400 terminal-text",
    fail:    "text-red-400 terminal-text",
    divider: "",
    score:   "text-foreground font-semibold terminal-text",
  };

  return (
    <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-border bg-card shadow-[0_0_80px_hsl(174_100%_50%/0.12)] backdrop-blur-sm">
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/20">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-amber-500/70" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
        </div>
        <span className="mx-auto text-xs text-muted-foreground terminal-text pr-6">
          // threat-monitor.sh
        </span>
      </div>

      {/* Terminal body */}
      <div className="p-5 space-y-2.5 min-h-[260px]">
        <div className="text-xs text-muted-foreground terminal-text mb-1">
          <span className="text-primary">user@eleviobiz</span>
          <span className="text-muted-foreground">:~$</span>
        </div>

        {lines.map((line, i) => (
          <div key={i} className={`text-xs transition-all duration-300 ${visible.includes(i) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"} ${colorMap[line.type]}`}>
            {line.type === "divider"
              ? <div className="border-t border-border my-1" />
              : line.type === "cmd"
              ? <><span className="text-muted-foreground">$ </span>{line.content}</>
              : line.type === "score"
              ? (
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground terminal-text">Security Score</span>
                    <span className="text-primary font-bold terminal-text">78/100</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-gradient-turquoise rounded-full transition-all duration-1000" style={{ width: visible.includes(i) ? "78%" : "0%" }} />
                  </div>
                </div>
              )
              : line.content}
          </div>
        ))}

        {visible.length >= lines.length && (
          <div className="text-xs terminal-text">
            <span className="text-muted-foreground">$ </span>
            <span className="terminal-cursor" />
          </div>
        )}
      </div>

      {/* Bottom status bar */}
      <div className="px-5 py-3 border-t border-border bg-muted/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-cyber-pulse" />
          <span className="text-xs text-muted-foreground terminal-text">Live monitoring active</span>
        </div>
        <span className="text-xs text-muted-foreground terminal-text">ElevioBiz SOC</span>
      </div>
    </div>
  );
};

/* ── Hero Section ────────────────────────────────── */
const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    {/* ── Background layers ── */}
    <div className="absolute inset-0 bg-gradient-hero" />
    <div className="absolute inset-0 cyber-grid-animated" />

    {/* Mesh orbs */}
    <div className="absolute -top-40 -left-40  w-[700px] h-[700px] rounded-full bg-primary/8  blur-[160px] pointer-events-none animate-float-slow" />
    <div className="absolute top-1/2  -right-60  w-[600px] h-[600px] rounded-full bg-blue-600/7 blur-[140px] pointer-events-none animate-float" style={{ animationDelay: "3s" }} />
    <div className="absolute -bottom-40 left-1/3  w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none animate-float-slow" style={{ animationDelay: "6s" }} />

    {/* Scan sweep */}
    <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent animate-scan-sweep pointer-events-none z-10" />

    {/* ── Content ── */}
    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-28 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-6 items-center">

        {/* Left — text */}
        <div className="animate-fade-in-up">
          {/* Announcement pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-primary/25 bg-primary/[0.07] mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="section-label text-[10px]">Trusted vCISO · Cybersecurity · AI Consulting</span>
          </div>

          {/* Headline */}
          <h1 className="text-[2.8rem] sm:text-6xl lg:text-[4.5rem] xl:text-[5rem] font-black leading-[0.95] tracking-tight mb-7">
            <span className="text-foreground block">Securing</span>
            <span className="text-foreground block">Today.<span className="text-gradient"> Engineering</span></span>
            <span className="text-foreground block">Tomorrow.</span>
          </h1>

          {/* Sub */}
          <p className="text-muted-foreground text-lg leading-relaxed max-w-[500px] mb-10">
            Enterprise-grade cybersecurity leadership and AI strategy — delivered as a flexible, affordable service built for growing businesses.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-14">
            <a href="https://calendly.com/abdulmuqtadirkhan93" target="_blank" rel="noopener noreferrer"
              className="btn-shimmer inline-flex items-center justify-center gap-2.5 bg-gradient-turquoise text-primary-foreground px-8 py-4 rounded-xl font-semibold text-base hover:opacity-90 transition-opacity glow-border">
              Book Free Assessment
              <ArrowRight size={17} />
            </a>
            <a href="#services"
              className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-8 py-4 rounded-xl font-semibold text-base hover:border-primary/30 hover:bg-white/[0.04] transition-all duration-300">
              Explore Services
              <ChevronRight size={17} className="text-muted-foreground" />
            </a>
          </div>

          {/* Inline stats */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
            {[
              { value: "50+",   label: "Clients Protected" },
              { value: "500+",  label: "Threats Neutralized" },
              { value: "99.9%", label: "Response SLA" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-black text-gradient mb-0.5 terminal-text">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — terminal mockup */}
        <div className="flex justify-center lg:justify-end animate-fade-in-up stagger-3">
          <TerminalMockup />
        </div>
      </div>
    </div>

    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float z-10">
      <div className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1.5">
        <div className="w-1 h-1.5 rounded-full bg-primary animate-bounce" />
      </div>
    </div>
  </section>
);

export { Navbar, HeroSection };
