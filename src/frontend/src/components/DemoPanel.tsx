import { Mic, Volume2, Wifi } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const DEMO_DESCRIPTIONS = [
  "There is an empty wooden chair three feet to your left.",
  "A person is approaching you from the right — they appear to be smiling.",
  "A low table with a glass of water is directly in front of you, about two feet away.",
  "The door is five feet ahead and slightly to your right — it is open.",
  "There are three steps leading upward two feet in front of you.",
];

const WAVE_COUNTS = 12;
const DURATIONS = [
  0.7, 1.0, 0.8, 1.3, 0.9, 1.1, 0.75, 1.2, 0.85, 1.0, 0.7, 1.15,
];

export default function DemoPanel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % DEMO_DESCRIPTIONS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="demo"
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: "oklch(0.09 0.01 240)" }}
    >
      {/* Subtle bottom gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, oklch(0.72 0.16 195 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto max-w-4xl px-6 relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-xs font-body font-semibold tracking-widest uppercase mb-3">
            Live Simulation
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Hear the Difference
          </h2>
        </motion.div>

        {/* HUD Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={isVisible ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          data-ocid="demo.card"
          className="relative mx-auto max-w-2xl"
        >
          {/* Outer glow ring */}
          <div
            className="absolute -inset-px rounded-2xl pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.72 0.16 195 / 0.4), oklch(0.65 0.18 175 / 0.2), oklch(0.72 0.16 195 / 0.1))",
            }}
          />

          <div
            data-ocid="demo.panel"
            className="glass-hud rounded-2xl p-8 md:p-10 relative overflow-hidden"
          >
            {/* Scan line effect */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
              <div
                className="scan-line absolute left-0 right-0 h-0.5 opacity-20"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.72 0.16 195), transparent)",
                }}
              />
            </div>

            {/* HUD Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className="relative flex h-2.5 w-2.5">
                  <span
                    className="pulse-ring absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ backgroundColor: "oklch(0.72 0.16 195)" }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2.5 w-2.5"
                    style={{ backgroundColor: "oklch(0.72 0.16 195)" }}
                  />
                </div>
                <span className="text-xs font-body font-semibold tracking-widest uppercase text-primary">
                  Open Palm — Active
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Wifi size={14} className="text-primary opacity-80" />
                <span className="text-xs text-muted-foreground font-body tabular-nums">
                  &lt;200ms
                </span>
              </div>
            </div>

            {/* Description display */}
            <div className="min-h-[100px] flex items-center mb-8">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5 }}
                  className="font-serif text-xl md:text-2xl text-foreground leading-relaxed"
                  style={{ fontWeight: 400 }}
                >
                  <span className="text-primary opacity-60 font-sans text-sm mr-1">
                    "
                  </span>
                  {DEMO_DESCRIPTIONS[currentIndex]}
                  <span className="text-primary opacity-60 font-sans text-sm ml-1">
                    "
                  </span>
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Audio wave visualizer */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-0.5 h-10">
                {Array.from({ length: WAVE_COUNTS }).map((_, i) => (
                  <div
                    // biome-ignore lint/suspicious/noArrayIndexKey: static fixed-length array
                    key={i}
                    className="wave-bar w-1 rounded-full"
                    style={
                      {
                        height: `${20 + Math.sin((i / WAVE_COUNTS) * Math.PI) * 20}px`,
                        backgroundColor: "oklch(0.72 0.16 195)",
                        opacity: 0.7 + (i % 3) * 0.1,
                        "--duration": `${DURATIONS[i % DURATIONS.length]}s`,
                        animationDelay: `${(i * 0.08).toFixed(2)}s`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <Mic size={14} className="text-primary" />
                <span className="text-xs text-muted-foreground font-body">
                  Listening
                </span>
                <span className="animate-blink text-primary">|</span>
              </div>
            </div>

            {/* Progress dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {DEMO_DESCRIPTIONS.map((_, i) => (
                <button
                  // biome-ignore lint/suspicious/noArrayIndexKey: static fixed-length array
                  key={i}
                  type="button"
                  onClick={() => setCurrentIndex(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === currentIndex
                      ? "w-6 h-2 bg-primary"
                      : "w-2 h-2 bg-muted-foreground opacity-30 hover:opacity-60"
                  }`}
                  aria-label={`Description ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-center text-muted-foreground font-body text-sm mt-8 flex items-center justify-center gap-2"
        >
          <Volume2 size={14} className="text-primary opacity-70" />
          This is what Open Palm sounds like — spatial, personal, calm.
        </motion.p>
      </div>
    </section>
  );
}
