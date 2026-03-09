import { BookOpen, Eye } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const USE_CASES = [
  {
    icon: Eye,
    label: "Visual Impairments",
    title: "A constant spatial companion",
    description:
      "For people who are blind or have low vision, Open Palm is a constant spatial companion — describing the world in real time, exactly as it is, without filtering or simplifying.",
    quote: '"There is an empty wooden chair three feet to your left."',
    accent: "oklch(0.72 0.16 195)",
    stat: "2.2B",
    statLabel: "people worldwide with vision impairment",
  },
  {
    icon: BookOpen,
    label: "Literacy Barriers",
    title: "Words made audible",
    description:
      "For people who struggle with text, Open Palm replaces signs, labels, and written instructions with clear spoken descriptions — restoring access to the built environment.",
    quote: '"The door ahead says Pharmacy. It is open."',
    accent: "oklch(0.78 0.13 210)",
    stat: "773M",
    statLabel: "adults globally who cannot read",
  },
];

export default function UseCases() {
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
      id="use-cases"
      ref={ref}
      className="py-24 md:py-32 gradient-mesh-bg"
      data-ocid="use_cases.section"
    >
      <div className="container mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-xs font-body font-semibold tracking-widest uppercase mb-3">
            Who It's For
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Designed for real people
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {USE_CASES.map((uc, i) => {
            const Icon = uc.icon;
            return (
              <motion.div
                key={uc.label}
                initial={{ opacity: 0, x: i === 0 ? -24 : 24 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
                className="relative rounded-2xl overflow-hidden p-8 md:p-10"
                style={{
                  background: "oklch(0.12 0.012 240)",
                  border: `1px solid ${uc.accent}30`,
                  boxShadow: `0 0 40px ${uc.accent}08`,
                }}
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${uc.accent}60, transparent)`,
                  }}
                />

                {/* Label */}
                <div className="flex items-center gap-2 mb-6">
                  <div
                    className="flex items-center justify-center w-9 h-9 rounded-lg"
                    style={{
                      background: `${uc.accent}15`,
                      border: `1px solid ${uc.accent}30`,
                    }}
                  >
                    <Icon size={18} style={{ color: uc.accent }} />
                  </div>
                  <span
                    className="text-xs font-body font-semibold tracking-widest uppercase"
                    style={{ color: uc.accent }}
                  >
                    {uc.label}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-foreground mb-4 tracking-tight">
                  {uc.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
                  {uc.description}
                </p>

                {/* Quote */}
                <div
                  className="rounded-xl px-5 py-4 mb-8"
                  style={{
                    background: `${uc.accent}08`,
                    border: `1px solid ${uc.accent}20`,
                  }}
                >
                  <p
                    className="font-serif text-base italic leading-relaxed"
                    style={{ color: uc.accent, opacity: 0.9 }}
                  >
                    {uc.quote}
                  </p>
                </div>

                {/* Stat */}
                <div className="flex items-baseline gap-2">
                  <span
                    className="font-display text-4xl font-bold"
                    style={{ color: uc.accent }}
                  >
                    {uc.stat}
                  </span>
                  <span className="text-muted-foreground text-xs font-body leading-tight max-w-[120px]">
                    {uc.statLabel}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
