import { Button } from "@/components/ui/button";
import { ArrowDown, Camera } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-mesh-bg"
    >
      {/* Radial glow at top */}
      <div className="absolute inset-0 gradient-radial-glow pointer-events-none" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.72 0.16 195) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.72 0.16 195) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: "oklch(0.72 0.16 195)" }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: "oklch(0.65 0.18 175)" }}
      />

      <div className="container mx-auto max-w-5xl px-6 pt-32 pb-24 text-center relative z-10">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-body font-medium tracking-widest uppercase glass-dark border-primary/30 text-primary">
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Powered by Nano Vision AI
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6"
        >
          <span className="text-foreground">The World,</span>
          <br />
          <span className="text-glow" style={{ color: "oklch(0.72 0.16 195)" }}>
            Described
          </span>
          <br />
          <span className="text-foreground">In Your Ear</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-body"
        >
          Open Palm gives people with visual impairments and literacy barriers
          real-time, conversational spatial awareness — powered by AR and nano
          vision AI.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={() => scrollTo("analysis")}
            className="bg-primary text-primary-foreground hover:opacity-90 font-body text-base px-8 py-6 glow-teal transition-all duration-300 w-full sm:w-auto"
            data-ocid="hero.primary_button"
          >
            <Camera className="mr-2 h-4 w-4" />
            Try It Now
          </Button>
          <Button
            size="lg"
            variant="ghost"
            onClick={() => scrollTo("how-it-works")}
            className="font-body text-base px-8 py-6 text-foreground border border-border hover:border-primary hover:text-primary transition-all duration-300 w-full sm:w-auto"
            data-ocid="hero.secondary_button"
          >
            See How It Works
            <ArrowDown className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="text-muted-foreground opacity-50"
          >
            <ArrowDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
