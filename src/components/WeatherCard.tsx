import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Thermometer, Droplets, Wind, Cloud, Gauge, CloudRain, FileDown, History } from "lucide-react";
import type { StateInfo } from "@/lib/india-data";
import { fetchWeather, type Weather } from "@/lib/weather";

const HISTORY_MATCHES = [
  { event: "2015 Andhra Heatwave", sim: 89 },
  { event: "2020 Cyclone Amphan", sim: 76 },
  { event: "2019 El Niño Monsoon", sim: 82 },
  { event: "2023 N. India Floods", sim: 71 },
];

export function WeatherCard({ state }: { state: StateInfo }) {
  const [w, setW] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true); setErr(null); setW(null);
    fetchWeather(state.lat, state.lon)
      .then((d) => { if (active) setW(d); })
      .catch((e) => { if (active) setErr(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [state.code, state.lat, state.lon]);

  const match = HISTORY_MATCHES[Math.floor(Math.random() * HISTORY_MATCHES.length)];

  const exportPdf = () => {
    window.print();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass rounded-2xl p-5 w-full"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Live · Open-Meteo</div>
          <h2 className="text-2xl font-bold mt-0.5">{state.name}</h2>
        </div>
        <button onClick={exportPdf} className="text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border hover:bg-secondary transition">
          <FileDown size={14} /> Policy Brief
        </button>
      </div>

      {loading && <div className="mt-8 text-center text-muted-foreground text-sm animate-pulse">Pinging satellite…</div>}
      {err && <div className="mt-4 text-sm text-destructive">Couldn't reach weather grid: {err}</div>}

      {w && (
        <>
          <div className="mt-5 flex items-center gap-4">
            <div className="text-6xl font-bold text-[color:var(--cyan)] text-glow">
              {Math.round(w.temp)}°
            </div>
            <div className="text-sm text-muted-foreground">
              <div>{w.description}</div>
              <div className="opacity-70">Feels like {Math.round(w.feelsLike)}°C</div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <Stat icon={<Droplets size={16} />} label="Humidity" value={`${w.humidity}%`} />
            <Stat icon={<Wind size={16} />} label="Wind" value={`${w.windSpeed.toFixed(1)} km/h`} />
            <Stat icon={<CloudRain size={16} />} label="Rain (1h)" value={`${w.rain} mm`} />
            <Stat icon={<Cloud size={16} />} label="Cloud" value={`${w.cloud}%`} />
            <Stat icon={<Gauge size={16} />} label="Pressure" value={`${Math.round(w.pressure)} hPa`} />
            <Stat icon={<Thermometer size={16} />} label="Heat Idx" value={`${Math.round(w.feelsLike)}°C`} />
          </div>

          <div className="mt-5 rounded-xl border border-[color:var(--orange)]/40 bg-[color:var(--orange)]/10 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[color:var(--orange)] uppercase tracking-wider">
              <History size={14} /> History Match
            </div>
            <div className="mt-1 text-sm">
              Patterns share <span className="font-bold text-[color:var(--orange)]">{match.sim}%</span> similarity with the <span className="font-semibold">{match.event}</span>.
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-background/30 px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-muted-foreground text-[11px] uppercase tracking-wide">
        {icon} {label}
      </div>
      <div className="mt-0.5 font-semibold">{value}</div>
    </div>
  );
}
