const frameworks = [
  "NIST CSF", "ISO 27001", "SOC 2 Type II", "GDPR", "HIPAA", "PCI DSS",
  "CIS Controls", "MITRE ATT&CK", "CMMC", "FedRAMP", "DORA", "NIS2",
  "NIST CSF", "ISO 27001", "SOC 2 Type II", "GDPR", "HIPAA", "PCI DSS",
  "CIS Controls", "MITRE ATT&CK", "CMMC", "FedRAMP", "DORA", "NIS2",
];

const TechSection = () => (
  <section className="py-10 border-y border-border overflow-hidden bg-gradient-dark-section relative">
    <div className="absolute inset-0 cyber-dots opacity-20" />

    <div className="relative z-10">
      {/* Label */}
      <p className="text-center section-label mb-8 text-muted-foreground">
        Compliance & Framework Expertise
      </p>

      {/* Marquee */}
      <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="marquee-track gap-3 flex">
          {frameworks.map((f, i) => (
            <div
              key={`${f}-${i}`}
              className="flex-shrink-0 px-5 py-2.5 rounded-full border border-border bg-card text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors cursor-default terminal-text whitespace-nowrap"
            >
              {f}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TechSection;
