import { Heart, MessageCircle, Navigation, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const FEATURES = [
  {
    icon: Zap,
    title: "Real-Time & Low Latency",
    description:
      "Descriptions arrive in under 200ms — fast enough to matter in the real world, whether you're navigating a crowd or finding a seat.",
    accent: "oklch(0.85 0.16 95)",
  },
  {
    icon: MessageCircle,
    title: "Conversational Language",
    description:
      "No robotic lists. No cold data dumps. Just calm, natural sentences like a trusted guide whispering beside you.",
    accent: "oklch(0.72 0.16 195)",
  },
  {
    icon: Navigation,
    title: "Spatial Precision",
    description:
      "Exact distances and directions — left, right, ahead, behind, close, far. You always know where things are relative to you.",
    accent: "oklch(0.65 0.18 175)",
  },
  {
    icon: Heart,
    title: "Emotional Awareness",
    description:
      "Open Palm notices when someone is smiling, rushing, or offering help — so human moments don't go unread.",
    accent: "oklch(0.70 0.22 15)",
  },
];

export default function Features() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      ref={ref}
      className="py-24 md:py-32"
      style={{ background: "oklch(0.09 0.01 240)" }}
      data-ocid="features.section"
    >
      <div className="container mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-primary text-xs font-body font-semibold tracking-widest uppercase mb-3">
            Capabilities
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight max-w-xl">
            Built with care. Engineered for life.
          </h2>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
                className="group relative p-8 rounded-2xl overflow-hidden"
                style={{
                  background: "oklch(0.12 0.012 240)",
                  border: "1px solid oklch(0.22 0.02 240)",
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{
                    background: `radial-gradient(ellipse 60% 60% at 30% 30%, ${feature.accent}08 0%, transparent 70%)`,
                  }}
                />

                {/* Icon */}
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5"
                  style={{
                    background: `${feature.accent}12`,
                    border: `1px solid ${feature.accent}30`,
                  }}
                >
                  <Icon size={22} style={{ color: feature.accent }} />
                </div>

                <h3 className="font-display text-lg font-bold text-foreground mb-3 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Corner accent */}
                <div
                  className="absolute bottom-0 right-0 w-16 h-16 opacity-20 rounded-tl-3xl pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, transparent 50%, ${feature.accent}30)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
