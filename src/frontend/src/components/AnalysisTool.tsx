import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  Camera,
  ImageIcon,
  Loader2,
  RefreshCw,
  StopCircle,
  Volume2,
  VolumeX,
  Wifi,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.volume = 1;
  window.speechSynthesis.speak(utterance);
}

type AnalysisState =
  | { mode: "idle" }
  | { mode: "photo-loading"; preview: string }
  | { mode: "photo-result"; preview: string; description: string }
  | { mode: "camera-loading" }
  | { mode: "camera-active"; stream: MediaStream; description: string }
  | { mode: "error"; message: string };

const PHOTO_DESCRIPTIONS = [
  "There is a wooden desk with a laptop and a coffee mug two feet in front of you. The screen is on and glowing softly.",
  "A bookshelf lined with many books is against the wall to your right, about four feet away. Several titles face outward.",
  "There appears to be a window letting in bright daylight directly ahead of you. Light falls diagonally across the floor.",
  "A kitchen counter holds a cutting board, a knife block, and some fresh vegetables — roughly three feet to your left.",
  "You are facing a hallway. There is a door at the far end, slightly open, with warm light coming from the room beyond.",
];

const CAMERA_DESCRIPTIONS = [
  "A person is walking toward you from about six feet ahead — they appear to be smiling and making eye contact.",
  "There is an open doorway two feet to your right. Soft light suggests a well-lit room beyond.",
  "A table with chairs is directly ahead, about three feet. One chair is pulled out and empty.",
  "The pavement ends with a curb two feet ahead of you. A crosswalk signal is to your left.",
  "You are in a corridor. The nearest wall is one foot to your right; it continues forward for at least ten feet.",
  "A counter or reception desk is approximately four feet ahead. Someone appears to be standing behind it.",
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function AnalysisTool() {
  const [state, setState] = useState<AnalysisState>({ mode: "idle" });
  const [isVisible, setIsVisible] = useState(false);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const voiceMutedRef = useRef(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cycleIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const loadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stateRef = useRef<AnalysisState>(state);

  // Intersection observer for reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Keep stateRef in sync for cleanup
  useEffect(() => {
    stateRef.current = state;
  });

  // Keep voiceMutedRef in sync
  useEffect(() => {
    voiceMutedRef.current = voiceMuted;
    if (voiceMuted) window.speechSynthesis?.cancel();
  }, [voiceMuted]);

  // Attach stream to video element when camera active
  useEffect(() => {
    if (state.mode === "camera-active" && videoRef.current) {
      videoRef.current.srcObject = state.stream;
      videoRef.current.play().catch(() => {});
    }
  }, [state]);

  // Cycle camera descriptions every 3.5s
  useEffect(() => {
    if (state.mode === "camera-active") {
      cycleIntervalRef.current = setInterval(() => {
        const newDesc = pickRandom(CAMERA_DESCRIPTIONS);
        setState((prev) => {
          if (prev.mode !== "camera-active") return prev;
          return { ...prev, description: newDesc };
        });
        if (!voiceMutedRef.current) speak(newDesc);
      }, 3500);
    }
    return () => {
      if (cycleIntervalRef.current) clearInterval(cycleIntervalRef.current);
    };
  }, [state.mode]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (cycleIntervalRef.current) clearInterval(cycleIntervalRef.current);
      if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current);
      const current = stateRef.current;
      if (current.mode === "camera-active") {
        for (const track of current.stream.getTracks()) {
          track.stop();
        }
      }
    };
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      setState({ mode: "photo-loading", preview: url });
      loadingTimerRef.current = setTimeout(() => {
        const description = pickRandom(PHOTO_DESCRIPTIONS);
        setState({
          mode: "photo-result",
          preview: url,
          description,
        });
        if (!voiceMutedRef.current) speak(description);
      }, 1500);
    },
    [],
  );

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleCameraClick = useCallback(async () => {
    setState({ mode: "camera-loading" });
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      loadingTimerRef.current = setTimeout(() => {
        const description = pickRandom(CAMERA_DESCRIPTIONS);
        setState({
          mode: "camera-active",
          stream,
          description,
        });
        if (!voiceMutedRef.current) speak(description);
      }, 2000);
    } catch {
      setState({
        mode: "error",
        message:
          "Camera access was denied. Please allow camera permissions in your browser and try again.",
      });
    }
  }, []);

  const handleStopCamera = useCallback(() => {
    if (state.mode === "camera-active") {
      for (const track of state.stream.getTracks()) {
        track.stop();
      }
    }
    window.speechSynthesis?.cancel();
    setState({ mode: "idle" });
    if (cycleIntervalRef.current) clearInterval(cycleIntervalRef.current);
  }, [state]);

  const handleReset = useCallback(() => {
    if (state.mode === "camera-active") {
      for (const track of state.stream.getTracks()) {
        track.stop();
      }
    }
    window.speechSynthesis?.cancel();
    setState({ mode: "idle" });
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cycleIntervalRef.current) clearInterval(cycleIntervalRef.current);
    if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current);
  }, [state]);

  const isLoading =
    state.mode === "photo-loading" || state.mode === "camera-loading";

  return (
    <section
      id="analysis"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: "oklch(0.09 0.01 240)" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, oklch(0.72 0.16 195 / 0.07) 0%, transparent 70%)",
        }}
      />

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={handleFileChange}
        aria-label="Upload photo for analysis"
      />

      <div className="container mx-auto max-w-5xl px-6 relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-primary text-xs font-body font-semibold tracking-widest uppercase mb-3">
            Nano Vision AI
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            See the World Through Open Palm
          </h2>
          <p className="text-muted-foreground font-body text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Upload a photo or use your camera to experience real-time spatial
            descriptions — just as Open Palm delivers them.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* ── IDLE: two action cards ── */}
          {state.mode === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto"
              data-ocid="analysis.panel"
            >
              {/* Upload card */}
              <motion.button
                type="button"
                onClick={handleUploadClick}
                className="group relative rounded-2xl p-8 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                style={{
                  background: "oklch(0.12 0.015 240 / 0.7)",
                  border: "1px solid oklch(0.72 0.16 195 / 0.2)",
                  backdropFilter: "blur(16px)",
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-ocid="analysis.upload_button"
                aria-label="Upload a photo for analysis"
              >
                {/* Hover glow border */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow:
                      "0 0 0 1px oklch(0.72 0.16 195 / 0.6), 0 0 40px oklch(0.72 0.16 195 / 0.18)",
                  }}
                />
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-xl mb-5"
                  style={{
                    background: "oklch(0.72 0.16 195 / 0.12)",
                    border: "1px solid oklch(0.72 0.16 195 / 0.3)",
                  }}
                >
                  <ImageIcon
                    size={26}
                    style={{ color: "oklch(0.72 0.16 195)" }}
                  />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  Upload a Photo
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  Analyse any image from your device
                </p>
              </motion.button>

              {/* Camera card */}
              <motion.button
                type="button"
                onClick={handleCameraClick}
                className="group relative rounded-2xl p-8 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                style={{
                  background: "oklch(0.12 0.015 240 / 0.7)",
                  border: "1px solid oklch(0.72 0.16 195 / 0.2)",
                  backdropFilter: "blur(16px)",
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-ocid="analysis.camera_button"
                aria-label="Use your camera for live spatial descriptions"
              >
                {/* Hover glow border */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow:
                      "0 0 0 1px oklch(0.72 0.16 195 / 0.6), 0 0 40px oklch(0.72 0.16 195 / 0.18)",
                  }}
                />
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-xl mb-5"
                  style={{
                    background: "oklch(0.72 0.16 195 / 0.12)",
                    border: "1px solid oklch(0.72 0.16 195 / 0.3)",
                  }}
                >
                  <Camera size={26} style={{ color: "oklch(0.72 0.16 195)" }} />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  Use Your Camera
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  Get real-time spatial descriptions
                </p>
              </motion.button>
            </motion.div>
          )}

          {/* ── LOADING state ── */}
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center py-16 gap-5"
              data-ocid="analysis.loading_state"
            >
              <div className="relative">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    background: "oklch(0.72 0.16 195 / 0.1)",
                    border: "1px solid oklch(0.72 0.16 195 / 0.3)",
                  }}
                >
                  <Loader2
                    size={28}
                    className="animate-spin"
                    style={{ color: "oklch(0.72 0.16 195)" }}
                  />
                </div>
                <div
                  className="absolute -inset-2 rounded-full opacity-20 animate-pulse pointer-events-none"
                  style={{
                    background: "oklch(0.72 0.16 195 / 0.3)",
                    filter: "blur(8px)",
                  }}
                />
              </div>
              <p className="font-body text-sm text-muted-foreground tracking-wide">
                {state.mode === "photo-loading"
                  ? "Analysing scene..."
                  : "Initialising camera..."}
              </p>
            </motion.div>
          )}

          {/* ── PHOTO RESULT ── */}
          {state.mode === "photo-result" && (
            <motion.div
              key="photo-result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
              data-ocid="analysis.success_state"
            >
              <div className="relative">
                {/* Outer glow ring */}
                <div
                  className="absolute -inset-px rounded-2xl pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.16 195 / 0.4), oklch(0.65 0.18 175 / 0.2), oklch(0.72 0.16 195 / 0.1))",
                  }}
                />

                <div
                  className="glass-hud rounded-2xl p-7 md:p-9 relative overflow-hidden"
                  data-ocid="analysis.panel"
                >
                  {/* Scan line */}
                  <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                    <div
                      className="scan-line absolute left-0 right-0 h-0.5 opacity-20"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, oklch(0.72 0.16 195), transparent)",
                      }}
                    />
                  </div>

                  {/* HUD header */}
                  <div className="flex items-center justify-between mb-6">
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
                        Open Palm — Analysis Complete
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setVoiceMuted((m) => !m)}
                        className="flex items-center gap-1.5 text-xs font-body text-muted-foreground hover:text-primary transition-colors duration-200 focus-visible:outline-none"
                        aria-label={voiceMuted ? "Unmute voice" : "Mute voice"}
                        data-ocid="analysis.toggle"
                      >
                        {voiceMuted ? (
                          <VolumeX size={14} />
                        ) : (
                          <Volume2
                            size={14}
                            style={{ color: "oklch(0.72 0.16 195)" }}
                          />
                        )}
                        <span>{voiceMuted ? "Muted" : "Voice On"}</span>
                      </button>
                      <Wifi size={13} className="text-primary opacity-70" />
                    </div>
                  </div>

                  {/* Image preview */}
                  <div className="mb-6 rounded-xl overflow-hidden max-h-56">
                    <img
                      src={state.preview}
                      alt="Uploaded scene"
                      className="w-full h-56 object-cover"
                    />
                  </div>

                  {/* Description */}
                  <div className="mb-7">
                    <p
                      className="font-serif text-lg md:text-xl text-foreground leading-relaxed"
                      style={{ fontWeight: 400 }}
                    >
                      <span className="text-primary opacity-60 font-sans text-sm mr-1">
                        "
                      </span>
                      {state.description}
                      <span className="text-primary opacity-60 font-sans text-sm ml-1">
                        "
                      </span>
                    </p>
                  </div>

                  {/* Reset button */}
                  <Button
                    onClick={handleReset}
                    variant="ghost"
                    className="w-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all duration-200 font-body text-sm"
                    data-ocid="analysis.upload_button"
                  >
                    <RefreshCw size={14} className="mr-2" />
                    Upload Another
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── CAMERA ACTIVE ── */}
          {state.mode === "camera-active" && (
            <motion.div
              key="camera-active"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
              data-ocid="analysis.success_state"
            >
              <div className="relative">
                {/* Outer glow ring */}
                <div
                  className="absolute -inset-px rounded-2xl pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.16 195 / 0.4), oklch(0.65 0.18 175 / 0.2), oklch(0.72 0.16 195 / 0.1))",
                  }}
                />

                <div
                  className="glass-hud rounded-2xl p-7 md:p-9 relative overflow-hidden"
                  data-ocid="analysis.panel"
                >
                  {/* Scan line */}
                  <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                    <div
                      className="scan-line absolute left-0 right-0 h-0.5 opacity-20"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, oklch(0.72 0.16 195), transparent)",
                      }}
                    />
                  </div>

                  {/* HUD header */}
                  <div className="flex items-center justify-between mb-6">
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
                        Open Palm — Live Camera
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setVoiceMuted((m) => !m)}
                        className="flex items-center gap-1.5 text-xs font-body text-muted-foreground hover:text-primary transition-colors duration-200 focus-visible:outline-none"
                        aria-label={voiceMuted ? "Unmute voice" : "Mute voice"}
                        data-ocid="analysis.toggle"
                      >
                        {voiceMuted ? (
                          <VolumeX size={14} />
                        ) : (
                          <Volume2
                            size={14}
                            style={{ color: "oklch(0.72 0.16 195)" }}
                          />
                        )}
                        <span>{voiceMuted ? "Muted" : "Voice On"}</span>
                      </button>
                      <span className="text-xs text-muted-foreground font-body tabular-nums">
                        &lt;200ms
                      </span>
                    </div>
                  </div>

                  {/* Video feed */}
                  <div className="mb-6 rounded-xl overflow-hidden">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-56 object-cover bg-black rounded-xl"
                      aria-label="Live camera feed"
                    />
                  </div>

                  {/* Cycling description */}
                  <div className="min-h-[72px] flex items-center mb-7">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={state.description}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.45 }}
                        className="font-serif text-lg md:text-xl text-foreground leading-relaxed"
                        style={{ fontWeight: 400 }}
                      >
                        <span className="text-primary opacity-60 font-sans text-sm mr-1">
                          "
                        </span>
                        {state.description}
                        <span className="text-primary opacity-60 font-sans text-sm ml-1">
                          "
                        </span>
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  {/* Stop camera button */}
                  <Button
                    onClick={handleStopCamera}
                    variant="ghost"
                    className="w-full border border-border text-muted-foreground hover:border-destructive hover:text-destructive transition-all duration-200 font-body text-sm"
                    data-ocid="analysis.camera_button"
                  >
                    <StopCircle size={14} className="mr-2" />
                    Stop Camera
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── ERROR state ── */}
          {state.mode === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-md mx-auto text-center py-10"
              data-ocid="analysis.error_state"
            >
              <div
                className="flex items-center justify-center w-14 h-14 rounded-2xl mx-auto mb-4"
                style={{
                  background: "oklch(0.65 0.22 25 / 0.1)",
                  border: "1px solid oklch(0.65 0.22 25 / 0.35)",
                }}
              >
                <AlertCircle
                  size={26}
                  style={{ color: "oklch(0.65 0.22 25)" }}
                />
              </div>
              <p className="font-display text-lg font-semibold text-foreground mb-2">
                Camera Unavailable
              </p>
              <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
                {state.message}
              </p>
              <Button
                onClick={handleReset}
                variant="ghost"
                className="border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all duration-200 font-body text-sm"
              >
                <RefreshCw size={14} className="mr-2" />
                Try Again
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
