import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import earthImg from "@/assets/earth.jpg";

export function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 2200);
    const t2 = setTimeout(() => setPhase(2), 4400);
    const t3 = setTimeout(() => onDone(), 5800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <AnimatePresence>
      <motion.div
        key="intro"
        className="fixed inset-0 z-[100] flex items-center justify-center starfield overflow-hidden"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        <button
          onClick={onDone}
          className="absolute top-6 right-6 text-xs text-muted-foreground hover:text-foreground border border-border rounded-full px-3 py-1.5 backdrop-blur-md"
        >
          Skip intro →
        </button>

        <div className="text-center">
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{
              scale: phase === 2 ? 2.5 : 1,
              opacity: phase === 2 ? 0 : 1,
            }}
            transition={{ duration: 1.4, ease: [0.32, 0.72, 0.3, 1] }}
            className="relative mx-auto"
            style={{ width: 380, height: 380 }}
          >
            <motion.img
              src={earthImg}
              alt="Earth"
              className="w-full h-full rounded-full object-cover spin-slow glow-cyan"
              animate={{ rotate: phase >= 1 ? 0 : 0 }}
            />
            {/* Locator pin drops onto India */}
            <AnimatePresence>
              {phase >= 1 && (
                <motion.div
                  className="absolute"
                  style={{ left: "52%", top: "44%" }}
                  initial={{ y: -200, opacity: 0, scale: 0.5 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 180, damping: 14 }}
                >
                  <div className="relative pulse-ring">
                    <MapPin className="text-[color:var(--orange)] drop-shadow-[0_0_18px_rgba(255,140,40,0.9)]" size={48} fill="currentColor" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10 text-5xl md:text-7xl font-bold tracking-tight text-glow"
          >
            ClimateVerse
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-3 text-sm md:text-base text-muted-foreground tracking-[0.3em] uppercase"
          >
            India · Climate Digital Twin
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
