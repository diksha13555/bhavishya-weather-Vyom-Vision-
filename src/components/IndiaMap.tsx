import { motion } from "framer-motion";
import { useState } from "react";
import { INDIA_STATES, type StateInfo } from "@/lib/india-data";
import indiaImg from "@/assets/india-3d.jpg";
import { MapPin } from "lucide-react";

export function IndiaMap({ onSelect, selected }: { onSelect: (s: StateInfo) => void; selected?: StateInfo | null }) {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <div className="relative w-full aspect-[10/11] max-w-3xl mx-auto rounded-2xl overflow-hidden glass">
      <img
        src={indiaImg}
        alt="3D map of India with weather zones"
        className="w-full h-full object-cover opacity-90"
        width={1280}
        height={1408}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60" />

      {INDIA_STATES.map((s) => {
        const isSel = selected?.code === s.code;
        const isHover = hover === s.code;
        return (
          <button
            key={s.code}
            onClick={() => onSelect(s)}
            onMouseEnter={() => setHover(s.code)}
            onMouseLeave={() => setHover(null)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-label={s.name}
          >
            <motion.div
              animate={{ scale: isSel ? 1.4 : isHover ? 1.2 : 1 }}
              className="relative"
            >
              <div className={`w-3 h-3 rounded-full ${isSel ? "bg-[color:var(--orange)] glow-orange" : "bg-[color:var(--cyan)] glow-cyan"}`} />
              {isSel && <div className="absolute inset-0 rounded-full pulse-ring" />}
            </motion.div>
            <div className={`absolute left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap text-[10px] font-medium tracking-wide px-2 py-0.5 rounded-md backdrop-blur-md transition ${isHover || isSel ? "opacity-100 bg-background/80" : "opacity-0 group-hover:opacity-100"}`}>
              {s.name}
            </div>
          </button>
        );
      })}

      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 left-4 glass rounded-lg px-3 py-1.5 text-xs flex items-center gap-2"
        >
          <MapPin size={14} className="text-[color:var(--orange)]" />
          {selected.name}
        </motion.div>
      )}
    </div>
  );
}
