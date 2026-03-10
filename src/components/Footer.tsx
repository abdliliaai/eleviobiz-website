import { Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-border">
    <div className="absolute inset-0 bg-gradient-dark-section" />
    <div className="absolute inset-0 cyber-dots opacity-[0.12]" />

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      {/* Top row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-16 border-b border-border">

        {/* Brand */}
        <div className="md:col-span-5">
          <div className="mb-5">
            <Logo iconSize={36} textSize="text-xl" />
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
            Enterprise-grade cybersecurity leadership and AI consulting for growing businesses. Your trusted vCISO partner.
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            {["vCISO Services", "AI Consulting", "Cybersecurity"].map((tag) => (
              <span key={tag} className="text-[10px] px-3 py-1.5 rounded-full border border-border text-muted-foreground terminal-text hover:border-primary/30 hover:text-primary transition-colors cursor-default">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="md:col-span-3">
          <h4 className="section-label text-[9px] text-muted-foreground mb-5">Services</h4>
          <ul className="space-y-2.5">
            {[
              { label: "vCISO as a Service",          href: "#vciso" },
              { label: "Security Assessments",         href: "#services" },
              { label: "AI-Powered Security Ops",      href: "#services" },
              { label: "AI Strategy & Advisory",       href: "#services" },
              { label: "Security Awareness Training",  href: "#workshops" },
              { label: "Incident Response Planning",   href: "#services" },
            ].map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 group">
                  {l.label}
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-4">
          <h4 className="section-label text-[9px] text-muted-foreground mb-5">Get In Touch</h4>
          <ul className="space-y-3">
            <li>
              <a href="mailto:hello@eleviobiz.com"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-8 h-8 rounded-lg border border-border bg-card flex items-center justify-center group-hover:border-primary/30 transition-colors">
                  <Mail size={13} className="text-primary" />
                </div>
                hello@eleviobiz.com
              </a>
            </li>
            <li>
              <a href="#"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-8 h-8 rounded-lg border border-border bg-card flex items-center justify-center group-hover:border-primary/30 transition-colors">
                  <Linkedin size={13} className="text-primary" />
                </div>
                Connect on LinkedIn
              </a>
            </li>
          </ul>

          {/* CTA */}
          <a
            href="https://calendly.com/abdulmuqtadirkhan93"
            target="_blank" rel="noopener noreferrer"
            className="btn-shimmer mt-6 inline-flex items-center gap-2 bg-gradient-turquoise text-primary-foreground px-5 py-2.5 rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity glow-sm"
          >
            Book Free Session
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} ElevioBiz. All rights reserved.
        </span>
        <div className="flex items-center gap-2">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </div>
          <span className="text-xs text-muted-foreground terminal-text">All systems operational</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
