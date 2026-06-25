import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { HISTORICAL_PRESETS } from "@/lib/india-data";
import { motion } from "framer-motion";
import { TrendingUp, Calendar, Zap } from "lucide-react";

export const Route = createFileRoute("/simulator")({
  head: () => ({
    meta: [
      { title: "What-If Simulator · ClimateVerse" },
      { name: "description", content: "Cross-variable climate simulation with historical presets and multi-year trajectory." },
    ],
  }),
  component: Sim,
});

function Sim() {
  const [tempDelta, setTempDelta] = useState(0);
  const [rainDelta, setRainDelta] = useState(0);
  const [years, setYears] = useState(1);

  // Cross-variable cascade: higher temp → less rain → drier soil → crop risk
  const cascades = useMemo(() => {
    const rainDrop = -tempDelta * 8 + rainDelta;
    const soilDry = Math.max(0, tempDelta * 12 - rainDelta);
    const cropRisk = Math.min(100, Math.max(0, tempDelta * 14 - rainDelta * 0.8));
    const droughtRegion = years * (tempDelta > 1.5 ? 20 : 8);
    return { rainDrop, soilDry, cropRisk, droughtRegion: Math.min(100, droughtRegion) };
  }, [tempDelta, rainDelta, years]);

  const heatColor = `oklch(${0.55 + Math.min(0.25, cascades.cropRisk / 400)} ${0.05 + cascades.cropRisk / 350} ${50 - cascades.cropRisk * 0.3})`;

  const loadPreset = (id: string) => {
    const p = HISTORICAL_PRESETS.find((x) => x.id === id);
    if (!p) return;
    setTempDelta(p.tempDelta);
    setRainDelta(p.rainDelta);
  };

  return (
    <div className="starfield min-h-[calc(100vh-3.5rem)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <header>
          <h1 className="text-3xl font-bold">What-If Simulator</h1>
          <p className="text-sm text-muted-foreground">Move a slider — see the chain reaction across India's climate system.</p>
        </header>

        <div className="glass rounded-2xl p-5">
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-2">
            <Zap size={14} /> Quick load · historical extremes
          </div>
          <div className="flex flex-wrap gap-2">
            {HISTORICAL_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => loadPreset(p.id)}
                className="px-3 py-1.5 rounded-full border border-border text-xs hover:bg-secondary"
                title={p.note}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="glass rounded-2xl p-5 space-y-4">
            <Slider label="Temperature delta" value={tempDelta} setValue={setTempDelta} min={-5} max={6} step={0.1} suffix="°C" />
            <Slider label="Rainfall delta" value={rainDelta} setValue={setRainDelta} min={-80} max={80} step={1} suffix="%" />
            <Slider label={<><Calendar size={14} className="inline mr-1" /> Trajectory horizon</>} value={years} setValue={setYears} min={1} max={5} step={1} suffix="yr" />
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
              <TrendingUp size={14} /> Cascading effects
            </div>
            <div className="space-y-3 text-sm">
              <Cascade label="Rainfall response" value={`${cascades.rainDrop.toFixed(0)}%`} pct={Math.abs(cascades.rainDrop)} />
              <Cascade label="Soil dryness" value={`${cascades.soilDry.toFixed(0)}`} pct={cascades.soilDry} />
              <Cascade label="Crop failure risk" value={`${cascades.cropRisk.toFixed(0)}%`} pct={cascades.cropRisk} />
              <Cascade label={`Drought spread (${years}yr)`} value={`${cascades.droughtRegion.toFixed(0)}%`} pct={cascades.droughtRegion} />
            </div>
          </div>
        </div>

        <motion.div
          className="glass rounded-2xl p-5 relative overflow-hidden"
          animate={{ borderColor: heatColor }}
        >
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
            Projected India heat-stress · year {years}
          </div>
          <div className="h-40 rounded-xl relative overflow-hidden" style={{ background: `radial-gradient(circle at 40% 60%, ${heatColor}, transparent 70%)` }}>
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-5xl font-bold" style={{ color: heatColor }}>
                {cascades.cropRisk > 70 ? "SEVERE" : cascades.cropRisk > 40 ? "ELEVATED" : "NORMAL"}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Slider({ label, value, setValue, min, max, step, suffix }: { label: React.ReactNode; value: number; setValue: (v: number) => void; min: number; max: number; step: number; suffix: string; }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono text-[color:var(--cyan)]">{value > 0 ? "+" : ""}{value}{suffix}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => setValue(parseFloat(e.target.value))}
        className="w-full accent-[color:var(--cyan)]"
      />
    </div>
  );
}

function Cascade({ label, value, pct }: { label: string; value: string; pct: number }) {
  const p = Math.min(100, Math.abs(pct));
  return (
    <div>
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono">{value}</span>
      </div>
      <div className="h-1.5 bg-secondary rounded-full mt-1 overflow-hidden">
        <motion.div
          className="h-full bg-[color:var(--orange)]"
          animate={{ width: `${p}%` }}
        />
      </div>
    </div>
  );
}
