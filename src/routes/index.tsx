import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Intro } from "@/components/Intro";
import { IndiaMap } from "@/components/IndiaMap";
import { WeatherCard } from "@/components/WeatherCard";
import { INDIA_STATES, type StateInfo } from "@/lib/india-data";
import { motion } from "framer-motion";
import { Tractor, Building2, Waves, Zap } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ClimateVerse · ISRO Climate Digital Twin for India" },
      { name: "description", content: "Live 3D climate dashboard of India — temperature, rainfall, disaster risk, AI-powered insights." },
    ],
  }),
  component: Home,
});

const SECTORS = [
  { id: "agri", label: "Agriculture", icon: Tractor },
  { id: "urban", label: "Urban", icon: Building2 },
  { id: "coastal", label: "Coastal", icon: Waves },
  { id: "energy", label: "Energy", icon: Zap },
];

function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [selected, setSelected] = useState<StateInfo | null>(INDIA_STATES[0]);
  const [sector, setSector] = useState("agri");

  return (
    <>
      {showIntro && <Intro onDone={() => setShowIntro(false)} />}

      <section className="starfield">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-6"
          >
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              India · <span className="text-[color:var(--cyan)] text-glow">Live Climate Twin</span>
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Pick a state on the 3D map for real-time conditions and AI-driven risk insight.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {SECTORS.map((s) => {
              const Icon = s.icon;
              const active = sector === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setSector(s.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs transition ${
                    active
                      ? "bg-[color:var(--orange)] text-[color:var(--accent-foreground)] border-transparent glow-orange"
                      : "border-border hover:bg-secondary"
                  }`}
                >
                  <Icon size={14} /> {s.label} Risk Overlay
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
            <IndiaMap onSelect={setSelected} selected={selected} />
            {selected && <WeatherCard state={selected} />}
          </div>
        </div>
      </section>
    </>
  );
}
