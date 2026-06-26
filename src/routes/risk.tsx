import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/risk")({
  head: () => ({
    meta: [
      { title: "Risk Model · ClimateVerse" },
      { name: "description", content: "Multi-layer state climate risk model — drought, heat, flood, cyclone, AQI." },
    ],
  }),
  component: Risk,
});

const STATES = ["Odisha", "Rajasthan", "Assam", "Kerala", "Maharashtra", "Punjab"];
const LAYERS = [
  { id: "heat", label: "Heat", color: "oklch(0.72 0.19 50)", pct: { Odisha: 60, Rajasthan: 92, Assam: 30, Kerala: 38, Maharashtra: 70, Punjab: 65 } },
  { id: "rain", label: "Rainfall", color: "oklch(0.78 0.15 220)", pct: { Odisha: 78, Rajasthan: 14, Assam: 88, Kerala: 95, Maharashtra: 62, Punjab: 48 } },
  { id: "flood", label: "Flood", color: "oklch(0.7 0.18 140)", pct: { Odisha: 70, Rajasthan: 12, Assam: 84, Kerala: 76, Maharashtra: 40, Punjab: 35 } },
  { id: "drought", label: "Drought", color: "oklch(0.85 0.18 80)", pct: { Odisha: 30, Rajasthan: 88, Assam: 18, Kerala: 12, Maharashtra: 52, Punjab: 42 } },
  { id: "cyclone", label: "Cyclone", color: "oklch(0.65 0.22 25)", pct: { Odisha: 90, Rajasthan: 8, Assam: 22, Kerala: 30, Maharashtra: 55, Punjab: 5 } },
] as const;

function Risk() {
  const [selected, setSelected] = useState<string>("Punjab");

  return (
    <div className="starfield min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3">Select State</div>
          <div className="space-y-2">
            {STATES.map((s) => {
              const active = s === selected;
              return (
                <button key={s} onClick={() => setSelected(s)}
                  className={`w-full text-left px-4 py-3 rounded-full border transition ${active
                    ? "border-[color:var(--orange)] bg-[color:var(--orange)]/5 text-[color:var(--orange)] glow-orange"
                    : "border-border bg-background/30 hover:bg-secondary/50"}`}>
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-center mb-4">{selected}</h2>
          <div className="relative w-full max-w-md mx-auto aspect-square">
            <RadialRings state={selected} />
          </div>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {LAYERS.map((l) => (
              <div key={l.id} className="rounded-xl border border-border p-3 text-center">
                <div className="w-3 h-3 rounded-full mx-auto" style={{ background: l.color }} />
                <div className="text-[11px] mt-1.5 text-muted-foreground">{l.label}</div>
                <div className="font-bold text-lg" style={{ color: l.color }}>{l.pct[selected as keyof typeof l.pct]}%</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground text-center">
            Each ring is a climate risk layer. Wider arcs = greater modelled exposure.
          </p>
        </div>
      </div>
    </div>
  );
}

function RadialRings({ state }: { state: string }) {
  const size = 360;
  const center = size / 2;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full">
      {LAYERS.map((l, i) => {
        const radius = 50 + i * 25;
        const pct = l.pct[state as keyof typeof l.pct] ?? 0;
        const c = 2 * Math.PI * radius;
        const dash = (pct / 100) * c;
        return (
          <g key={l.id} transform={`rotate(-90 ${center} ${center})`}>
            <circle cx={center} cy={center} r={radius} fill="none" stroke="oklch(1 0 0 / 0.08)" strokeWidth={10} />
            <circle cx={center} cy={center} r={radius} fill="none" stroke={l.color} strokeWidth={10}
              strokeLinecap="round" strokeDasharray={`${dash} ${c}`} />
          </g>
        );
      })}
      <text x={center} y={center + 6} textAnchor="middle" className="fill-current" fontSize="22" fontWeight="700">
        {state}
      </text>
    </svg>
  );
}
