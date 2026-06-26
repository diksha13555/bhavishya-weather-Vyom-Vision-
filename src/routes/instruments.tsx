import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { INDIA_STATES, type StateInfo } from "@/lib/india-data";
import { fetchWeather, type Weather } from "@/lib/weather";
import { Sun, Cloud, CloudRain, CloudSnow, Zap } from "lucide-react";

export const Route = createFileRoute("/instruments")({
  head: () => ({
    meta: [
      { title: "Instruments · ClimateVerse" },
      { name: "description", content: "Doppler radar, gauges and forecast strip — live weather instruments." },
    ],
  }),
  component: Instruments,
});

function Instruments() {
  const [state, setState] = useState<StateInfo>(INDIA_STATES.find(s => s.code === "PB")!);
  const [w, setW] = useState<Weather | null>(null);

  useEffect(() => {
    setW(null);
    fetchWeather(state.lat, state.lon).then(setW).catch(() => {});
  }, [state.code, state.lat, state.lon]);

  return (
    <div className="starfield min-h-[calc(100vh-4rem)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold">Instruments</h1>
            <p className="text-sm text-muted-foreground">Doppler radar and gauges for {state.name}.</p>
          </div>
          <select value={state.code} onChange={(e) => setState(INDIA_STATES.find(s => s.code === e.target.value)!)}
            className="bg-background/50 border border-border rounded-lg px-3 py-2 text-sm">
            {INDIA_STATES.map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}
          </select>
        </div>

        <Capsule title="Temperature">
          <div className="grid grid-cols-3 gap-6 items-center">
            <Gauge label="High" value={w ? Math.round(w.temp + 4) : 0} max={50} color="var(--orange)" suffix="°C" />
            <Gauge label="Now" value={w ? Math.round(w.temp) : 0} max={50} color="var(--cyan)" suffix="°C" />
            <Gauge label="Low" value={w ? Math.round(w.temp - 6) : 0} max={50} color="oklch(0.7 0.18 140)" suffix="°C" />
          </div>
        </Capsule>

        <Capsule title="Doppler Radar">
          <div className="relative aspect-square max-w-md mx-auto">
            <DopplerRadar humidity={w?.humidity ?? 68} />
          </div>
        </Capsule>

        <Capsule title="Humidity">
          <div className="grid grid-cols-2 gap-6 items-center px-6">
            <div>
              <div className="text-3xl font-bold text-[color:var(--cyan)]">{w ? `${Math.round(w.windSpeed)}km/h` : "—"}</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Wind speed</div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold" style={{ color: "oklch(0.7 0.18 140)" }}>{w ? `${Math.round(w.pressure)}hPa` : "—"}</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Pressure</div>
            </div>
          </div>
        </Capsule>

        <Capsule title="5-Day forecast">
          <div className="grid grid-cols-5 gap-3">
            {forecast(w).map((d, i) => {
              const Icon = d.icon;
              return (
                <div key={i} className="rounded-xl border border-border p-3 text-center">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{d.day}</div>
                  <Icon className="mx-auto my-2 text-[color:var(--cyan)]" />
                  <div className="text-sm font-semibold">{d.hi}° / {d.lo}°</div>
                </div>
              );
            })}
          </div>
        </Capsule>
      </div>
    </div>
  );
}

function Capsule({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-full px-2 py-1.5">
      <div className="rounded-[2rem] border border-border bg-background/30 p-6">
        <div className="text-center text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-4">{title}</div>
        {children}
      </div>
    </div>
  );
}

function Gauge({ label, value, max, color, suffix }: { label: string; value: number; max: number; color: string; suffix: string }) {
  const pct = Math.max(0, Math.min(1, value / max));
  const r = 50, c = 2 * Math.PI * r;
  return (
    <div className="relative aspect-square">
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <g transform="rotate(-90 60 60)">
          <circle cx="60" cy="60" r={r} fill="none" stroke="oklch(1 0 0 / 0.08)" strokeWidth="10" />
          <circle cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="10"
            strokeLinecap="round" strokeDasharray={`${pct * c} ${c}`} />
        </g>
        <text x="60" y="60" textAnchor="middle" fontSize="18" fontWeight="700" fill={color}>{value}{suffix}</text>
        <text x="60" y="78" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.6">{label}</text>
      </svg>
    </div>
  );
}

function DopplerRadar({ humidity }: { humidity: number }) {
  return (
    <div className="relative w-full h-full rounded-full bg-background/40 border border-[color:var(--cyan)]/30 overflow-hidden">
      {[1,2,3].map((i) => (
        <div key={i} className="absolute rounded-full border border-[color:var(--cyan)]/20"
          style={{ inset: `${i * 12}%` }} />
      ))}
      <div className="absolute inset-x-0 top-1/2 h-px bg-[color:var(--cyan)]/20" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-[color:var(--cyan)]/20" />

      {/* orange blip top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full"
        style={{ background: "radial-gradient(circle, var(--orange) 0%, transparent 60%)" }} />
      {/* cyan blip right */}
      <div className="absolute top-1/4 right-2 w-20 h-20 rounded-full"
        style={{ background: "radial-gradient(circle, var(--cyan) 0%, transparent 60%)" }} />

      <div className="absolute inset-0 radar-sweep origin-center" style={{
        background: "conic-gradient(from 0deg, transparent 0deg, color-mix(in oklab, var(--cyan) 50%, transparent) 40deg, transparent 80deg)",
      }} />

      <div className="absolute inset-0 grid place-items-center">
        <div className="text-4xl font-bold text-[color:var(--cyan)] text-glow">{Math.round(humidity)}%</div>
      </div>

      <div className="absolute left-1/2 top-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--cyan)]" />
      {["N","E","S","W"].map((d, i) => (
        <div key={d} className="absolute text-[10px] text-muted-foreground"
          style={{
            top: i===0? "4%": i===2 ? "92%" : "48%",
            left: i===1? "92%": i===3 ? "4%" : "48%",
          }}>{d}</div>
      ))}
    </div>
  );
}

function forecast(w: Weather | null) {
  const base = w?.temp ?? 28;
  const icons = [Sun, Cloud, CloudRain, Zap, CloudSnow];
  return ["MON","TUE","WED","THU","FRI"].map((day, i) => ({
    day, icon: icons[i],
    hi: Math.round(base + 4 - i),
    lo: Math.round(base - 4 + (i % 2)),
  }));
}
