import { Brain, Eye, Headphones } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    number: "01",
    icon: Eye,
    title: "Nano Vision Sees",
    description:
      "The Banana Nano Vision sensor captures the scene in real time — objects, distances, faces, emotions, and spatial relationships all at once.",
    accent: "oklch(0.72 0.16 195)",
  },
  {
    number: "02",
    icon: Brain,
    title: "AI Understands Context",
    description:
      "The AI doesn't just detect objects — it understands distance, orientation, emotion, and context. A chair isn't just a chair; it's an empty wooden chair three feet to your left.",
    accent: "oklch(0.65 0.18 175)",
  },
  {
    number: "03",
    icon: Headphones,
    title: "You Hear a Story",
    description:
      "A calm voice whispers a natural-language description into your ear via wearable or handheld AR. No beeps. No lists. Just a steady, trusted companion.",
    accent: "oklch(0.78 0.13 210)",
  },
];

export default function HowItWorks() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="py-24 md:py-32 gradient-mesh-bg"
      data-ocid="how_it_works.section"
    >
      <div className="container mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-primary text-xs font-body font-semibold tracking-widest uppercase mb-3">
            How It Works
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Three steps. One calm voice.
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div
            className="hidden md:block absolute top-16 left-[16.67%] right-[16.67%] h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.72 0.16 195 / 0.3), oklch(0.72 0.16 195 / 0.3), transparent)",
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 32 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Icon circle */}
                  <div
                    className="relative flex items-center justify-center w-16 h-16 rounded-full mb-6 z-10"
                    style={{
                      background: `oklch(from ${step.accent} l c h / 0.1)`,
                      border: `1px solid ${step.accent}40`,
                      boxShadow: `0 0 24px ${step.accent}20`,
                    }}
                  >
                    <Icon size={26} style={{ color: step.accent }} />
                    {/* Step number badge */}
                    <span
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-[10px] font-display font-bold flex items-center justify-center"
                      style={{
                        background: step.accent,
                        color: "oklch(0.08 0.01 240)",
                      }}
                    >
                      {i + 1}
                    </span>
                  </div>

                  <h3
                    className="font-display text-xl font-bold mb-3 tracking-tight"
                    style={{ color: step.accent }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
