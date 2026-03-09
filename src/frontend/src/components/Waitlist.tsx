import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertCircle, CheckCircle2, Headphones, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useJoinWaitlist, useWaitlistCount } from "../hooks/useQueries";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [position, setPosition] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const { data: waitlistCount } = useWaitlistCount();
  const { mutate: joinWaitlist, isPending, isError, error } = useJoinWaitlist();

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) return;
    joinWaitlist(email, {
      onSuccess: (count) => {
        setPosition(Number(count));
        setSubmitted(true);
      },
    });
  };

  return (
    <section
      id="waitlist"
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "oklch(0.09 0.01 240)" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, oklch(0.72 0.16 195 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto max-w-2xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div
              className="flex items-center justify-center w-16 h-16 rounded-2xl"
              style={{
                background: "oklch(0.72 0.16 195 / 0.1)",
                border: "1px solid oklch(0.72 0.16 195 / 0.3)",
                boxShadow: "0 0 32px oklch(0.72 0.16 195 / 0.2)",
              }}
            >
              <Headphones size={28} style={{ color: "oklch(0.72 0.16 195)" }} />
            </div>
          </div>

          <p className="text-primary text-xs font-body font-semibold tracking-widest uppercase mb-3">
            Early Access
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            Be Among the First
          </h2>
          <p className="text-muted-foreground font-body text-base md:text-lg leading-relaxed mb-3">
            Open Palm is coming soon. Join the waitlist and help shape
            accessible AR for everyone.
          </p>

          {/* Waitlist count */}
          {waitlistCount !== undefined && Number(waitlistCount) > 0 && (
            <p className="text-sm text-primary font-body mb-8">
              {Number(waitlistCount).toLocaleString()} people already waiting
            </p>
          )}

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3"
                  noValidate
                >
                  <div className="flex-1 relative">
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isPending}
                      className="bg-card border-border text-foreground placeholder:text-muted-foreground font-body py-6 text-base focus-visible:ring-primary focus-visible:border-primary"
                      aria-label="Email address"
                      data-ocid="waitlist.input"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isPending || !isValidEmail(email)}
                    className="bg-primary text-primary-foreground hover:opacity-90 font-body text-base px-8 py-6 glow-teal disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                    data-ocid="waitlist.submit_button"
                  >
                    {isPending ? (
                      <>
                        <Loader2
                          className="mr-2 h-4 w-4 animate-spin"
                          data-ocid="waitlist.loading_state"
                        />
                        Joining...
                      </>
                    ) : (
                      "Join Waitlist"
                    )}
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
                  data-ocid="waitlist.success_state"
                  className="flex flex-col items-center gap-4 py-8"
                >
                  <div
                    className="flex items-center justify-center w-16 h-16 rounded-full"
                    style={{
                      background: "oklch(0.72 0.16 195 / 0.15)",
                      border: "1px solid oklch(0.72 0.16 195 / 0.5)",
                    }}
                  >
                    <CheckCircle2
                      size={32}
                      style={{ color: "oklch(0.72 0.16 195)" }}
                    />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-foreground mb-1">
                      You're in!
                    </p>
                    {position !== null && (
                      <p className="text-primary font-body text-lg">
                        You're <span className="font-bold">#{position}</span> on
                        the waitlist
                      </p>
                    )}
                    <p className="text-muted-foreground font-body text-sm mt-2">
                      We'll reach out when Open Palm is ready.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error state */}
            {isError && !submitted && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                data-ocid="waitlist.error_state"
                className="flex items-center gap-2 mt-3 text-sm text-destructive justify-center"
              >
                <AlertCircle size={14} />
                <span className="font-body">
                  {error?.message || "Something went wrong. Please try again."}
                </span>
              </motion.div>
            )}
          </motion.div>

          <p className="text-muted-foreground font-body text-xs mt-6 opacity-60">
            No spam. No selling your data. Just a note when we're ready.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
