export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="footer"
      className="relative border-t border-border py-16"
      style={{ background: "oklch(0.08 0.01 240)" }}
      data-ocid="footer.section"
    >
      <div className="container mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2.5 mb-4 group"
              aria-label="Open Palm home"
            >
              <img
                src="/assets/generated/open-palm-logo-transparent.dim_200x200.png"
                alt="Open Palm"
                className="w-8 h-8 object-contain"
              />
              <span className="font-display font-bold text-base text-foreground tracking-tight">
                Open Palm
              </span>
            </button>
            <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
              Spatial awareness for everyone.
            </p>
            <p className="text-muted-foreground font-body text-xs leading-relaxed opacity-70">
              Built for the 2.2 billion people worldwide with vision impairment
              and the millions who face literacy barriers.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-sm text-foreground mb-4 tracking-tight">
              Navigate
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Features", id: "features" },
                { label: "How It Works", id: "how-it-works" },
                { label: "Use Cases", id: "use-cases" },
                { label: "Join Waitlist", id: "waitlist" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors font-body"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Mission */}
          <div>
            <h4 className="font-display font-bold text-sm text-foreground mb-4 tracking-tight">
              Our Mission
            </h4>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              We believe everyone deserves access to their environment. Open
              Palm uses nano vision AI to give real-time, conversational spatial
              awareness to those who need it most.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground font-body text-xs">
            © {currentYear}. Built with{" "}
            <span style={{ color: "oklch(0.70 0.22 15)" }}>♥</span> using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex items-center gap-1">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: "oklch(0.72 0.16 195)" }}
            />
            <span className="text-xs text-muted-foreground font-body">
              Accessibility first
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
