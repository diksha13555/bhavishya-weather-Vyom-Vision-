import { createFileRoute } from "@tanstack/react-router";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell, Legend } from "recharts";
import { AlertTriangle, Activity, MapPin, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard · VyomVision" },
      { name: "description", content: "Compare states by rainfall, temperature, and disaster risk across India." },
    ],
  }),
  component: Dashboard,
});

const RAIN = [
  { state: "Kerala", v: 102 }, { state: "Assam", v: 78 },
  { state: "Maharashtra", v: 41 }, { state: "Odisha", v: 33 }, { state: "Rajasthan", v: 6 },
];
const TEMP = [
  { state: "Rajasthan", v: 44 }, { state: "Odisha", v: 38 },
  { state: "Maharashtra", v: 36 }, { state: "Assam", v: 32 }, { state: "Kerala", v: 31 },
];
const TOP_STATES = [
  { name: "Odisha", v: 92, color: "oklch(0.65 0.22 25)" },
  { name: "Rajasthan", v: 78, color: "oklch(0.72 0.19 50)" },
  { name: "Assam", v: 62, color: "oklch(0.78 0.15 220)" },
  { name: "Kerala", v: 54, color: "oklch(0.7 0.18 140)" },
  { name: "Maharashtra", v: 38, color: "oklch(0.6 0.1 240)" },
];

function Dashboard() {
  const { t } = useI18n();
  const RISKS = [
    { kindKey: "cycloneRisk", region: "Odisha", pct: 85, tierKey: "tierHigh", color: "var(--orange)" },
    { kindKey: "heatwaveRisk", region: "Rajasthan", pct: 60, tierKey: "tierModerate", color: "oklch(0.85 0.18 80)" },
    { kindKey: "floodRisk", region: "Kerala", pct: 38, tierKey: "tierLow", color: "var(--cyan)" },
  ];
  const PIE = [
    { nameKey: "pieRain", value: 32, color: "oklch(0.78 0.15 220)" },
    { nameKey: "pieHeat", value: 26, color: "oklch(0.72 0.19 50)" },
    { nameKey: "pieHumidity", value: 18, color: "oklch(0.7 0.18 140)" },
    { nameKey: "piePollution", value: 14, color: "oklch(0.72 0.18 300)" },
    { nameKey: "pieWind", value: 10, color: "oklch(0.85 0.18 95)" },
  ].map(p => ({ ...p, name: t(p.nameKey) }));

  return (
    <div className="starfield min-h-[calc(100vh-3.5rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <header>
          <h1 className="text-3xl font-bold">{t("dashTitle")}</h1>
          <p className="text-sm text-muted-foreground">{t("dashSubtitle")}</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <KPI icon={<Activity size={16} />} label={t("activeMonitoring")} value={t("activeMonitoringVal")} />
          <KPI icon={<MapPin size={16} />} label={t("highRiskZones")} value={t("highRiskZonesVal")} />
          <KPI icon={<Sparkles size={16} />} label={t("modelConfidence")} value="91%" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card title={t("cardRainfall")}>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={RAIN} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" stroke="currentColor" fontSize={11} opacity={0.6} />
                <YAxis dataKey="state" type="category" stroke="currentColor" fontSize={11} opacity={0.7} width={90} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                <Bar dataKey="v" fill="oklch(0.78 0.15 220)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title={t("cardMaxTemp")}>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={TEMP} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" stroke="currentColor" fontSize={11} opacity={0.6} />
                <YAxis dataKey="state" type="category" stroke="currentColor" fontSize={11} opacity={0.7} width={90} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                <Bar dataKey="v" fill="oklch(0.72 0.19 50)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title={<><AlertTriangle size={16} className="inline mr-1 text-[color:var(--orange)]" /> {t("cardDisaster")}</>}>
            <div className="space-y-3">
              {RISKS.map((r) => (
                <div key={r.kindKey} className="rounded-xl border border-border p-3">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{t(r.kindKey)}</span>
                    <span className="text-muted-foreground">{r.region}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-3">
                    <div className="text-2xl font-bold" style={{ color: r.color as string }}>{r.pct}%</div>
                    <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${r.pct}%`, background: r.color as string }} />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{t(r.tierKey)}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title={t("cardComposition")}>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={PIE} dataKey="value" nameKey="name" innerRadius={45} outerRadius={85} paddingAngle={2}>
                  {PIE.map((p, i) => <Cell key={i} fill={p.color} />)}
                </Pie>
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card title={t("cardTopRisk")}>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={TOP_STATES}>
              <XAxis dataKey="name" stroke="currentColor" fontSize={11} opacity={0.7} />
              <YAxis stroke="currentColor" fontSize={11} opacity={0.6} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
              <Bar dataKey="v" radius={[8, 8, 0, 0]}>
                {TOP_STATES.map((s, i) => <Cell key={i} fill={s.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

function KPI({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-xs text-muted-foreground flex items-center gap-1.5">{icon} {label}</div>
      <div className="text-2xl font-bold text-[color:var(--orange)] mt-1">{value}</div>
    </div>
  );
}

function Card({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-sm font-semibold mb-3">{title}</div>
      {children}
    </div>
  );
}
