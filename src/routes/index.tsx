import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Intro } from "@/components/Intro";
import { IndiaMap } from "@/components/IndiaMap";
import { WeatherCard } from "@/components/WeatherCard";
import { INDIA_STATES, type StateInfo } from "@/lib/india-data";
import { motion } from "framer-motion";
import { Tractor, Building2, Waves, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VyomVision · ISRO Climate Digital Twin for India" },
      { name: "description", content: "Live 3D climate dashboard of India — temperature, rainfall, disaster risk, AI-powered insights." },
    ],
  }),
  component: Home,
});

const SECTORS = [
  { id: "agri", labelKey: "sectorAgri", icon: Tractor },
  { id: "urban", labelKey: "sectorUrban", icon: Building2 },
  { id: "coastal", labelKey: "sectorCoastal", icon: Waves },
  { id: "energy", labelKey: "sectorEnergy", icon: Zap },
];

function Home() {
  const { t } = useI18n();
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
              {t("homeTitleA")} <span className="text-[color:var(--cyan)] text-glow">{t("homeTitleB")}</span>
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">{t("homeSubtitle")}</p>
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
                  <Icon size={14} /> {t(s.labelKey)} {t("riskOverlay")}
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
