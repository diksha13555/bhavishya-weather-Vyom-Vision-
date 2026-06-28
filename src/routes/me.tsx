import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  MapPin, LayoutDashboard, Map as MapIcon, Cloud, AlertTriangle, Satellite,
  FileText, Settings as Cog, HelpCircle, Bell, ShieldCheck, Radar as RadarIcon,
  Droplets, Thermometer, Wind, Heart, Trash2, Loader2,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { fetchWeather, type Weather } from "@/lib/weather";

export const Route = createFileRoute("/me")({
  head: () => ({
    meta: [
      { title: "My Region · VyomVision" },
      { name: "description", content: "Personal command center with localized climate intel." },
    ],
  }),
  component: Me,
});

const NAV = [
  { id: "dash", icon: LayoutDashboard, label: "Dashboard", sub: "Overview" },
  { id: "map", icon: MapIcon, label: "Live Map", sub: "Real-time Monitoring" },
  { id: "wx", icon: Cloud, label: "Weather", sub: "Forecast & Analysis" },
  { id: "alerts", icon: AlertTriangle, label: "Alerts", sub: "Critical Notifications", badge: 2 },
  { id: "sat", icon: Satellite, label: "Satellite Data", sub: "Imagery & Layers" },
  { id: "rep", icon: FileText, label: "Reports", sub: "Analytics & Logs" },
  { id: "set", icon: Cog, label: "Settings", sub: "Preferences" },
  { id: "help", icon: HelpCircle, label: "Help & Support", sub: "Documentation" },
];

const SAVED_REGIONS = ["Mumbai", "Bengaluru"];
const ALERT_SUBS = ["Cyclone", "Heatwave", "Flood", "AQI > 150", "Drought"];

type Pos = { lat: number; lon: number; accuracy: number; place: string; elevation: number };

function Me() {
  const { user } = useAuth();
  const [phase, setPhase] = useState<"locating" | "ready" | "error">("locating");
  const [pos, setPos] = useState<Pos | null>(null);
  const [wx, setWx] = useState<Weather | null>(null);
  const [tick, setTick] = useState(0);
  const [savedRegions, setSavedRegions] = useState(SAVED_REGIONS);
  const [subs, setSubs] = useState<Record<string, boolean>>(Object.fromEntries(ALERT_SUBS.map(a => [a, true])));
  const [nextPass, setNextPass] = useState(272);

  useEffect(() => {
    const t = setInterval(() => setTick((v) => v + 1), 1000);
    const np = setInterval(() => setNextPass((v) => (v > 0 ? v - 1 : 600)), 1000);
    return () => { clearInterval(t); clearInterval(np); };
  }, []);

  const locate = () => {
    setPhase("locating"); setPos(null); setWx(null);
    // Hard timeout so we NEVER hang forever — fall back to Patiala
    const timeout = setTimeout(() => {
      finalize({ lat: 30.3398, lon: 76.3869, accuracy: 5, place: "Patiala, Punjab", elevation: 250 });
    }, 2800);
    // Defensive: if even the fallback hasn't resolved in 9s, surface an error UI
    const errorGuard = setTimeout(() => {
      setPhase((p) => (p === "locating" ? "error" : p));
    }, 9000);
    const done = () => { clearTimeout(timeout); clearTimeout(errorGuard); };

    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (p) => {
          done();
          const place = await reverseGeocode(p.coords.latitude, p.coords.longitude).catch(() => "Your location");
          finalize({
            lat: p.coords.latitude, lon: p.coords.longitude,
            accuracy: Math.round(p.coords.accuracy ?? 10),
            place, elevation: Math.round(p.coords.altitude ?? 0),
          });
        },
        () => { done(); finalize({ lat: 30.3398, lon: 76.3869, accuracy: 5, place: "Patiala, Punjab", elevation: 250 }); },
        { timeout: 2500, enableHighAccuracy: false }
      );
    } else {
      // No geolocation API at all
      done();
      finalize({ lat: 30.3398, lon: 76.3869, accuracy: 5, place: "Patiala, Punjab", elevation: 250 });
    }
  };

  const finalize = async (p: Pos) => {
    setPos(p);
    try {
      const w = await fetchWeather(p.lat, p.lon);
      setWx(w);
    } catch { /* still show position */ }
    setPhase("ready");
  };

  useEffect(() => { locate(); /* auto-run on mount */ // eslint-disable-next-line
  }, []);

  const removeRegion = (r: string) => setSavedRegions((s) => s.filter(x => x !== r));

  const mm = String(Math.floor(nextPass / 60)).padStart(2, "0");
  const ss = String(nextPass % 60).padStart(2, "0");
  const time = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="starfield min-h-[calc(100vh-4rem)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        {/* Account banner (matches screenshot 4) */}
        {user && (
          <div className="glass rounded-2xl p-5 mb-5 flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Signed in as</div>
              <div className="font-semibold text-lg">{user.email}</div>
            </div>
            <button onClick={locate} className="px-4 py-2 rounded-full bg-[color:var(--orange)] text-[color:var(--accent-foreground)] glow-orange text-sm font-semibold flex items-center gap-2">
              <MapPin size={14} /> Locate me
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-[200px_1fr_340px] gap-4">
          {/* SIDEBAR */}
          <aside className="glass rounded-2xl p-3 self-start">
            <div className="px-3 py-2 mb-2">
              <div className="text-xs font-bold text-[color:var(--orange)]">Bhuvan</div>
              <div className="text-[10px] text-muted-foreground">Personal Command Center</div>
            </div>
            <div className="space-y-0.5">
              {NAV.map((n) => {
                const Icon = n.icon;
                const active = n.id === "dash";
                return (
                  <button key={n.id}
                    className={`w-full flex items-start gap-2.5 px-3 py-2 rounded-lg text-left transition ${active ? "bg-[color:var(--cyan)]/10 border border-[color:var(--cyan)]/40" : "hover:bg-secondary/50"}`}>
                    <Icon size={16} className={active ? "text-[color:var(--cyan)] mt-0.5" : "text-muted-foreground mt-0.5"} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold flex items-center gap-1.5">{n.label}
                        {n.badge && <span className="text-[9px] bg-destructive text-destructive-foreground px-1.5 rounded-full">{n.badge}</span>}
                      </div>
                      <div className="text-[10px] text-muted-foreground">{n.sub}</div>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 p-3 rounded-xl border border-border">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">System Status</div>
              <div className="text-xs text-[color:var(--cyan)] font-semibold mt-1">All Systems Operational</div>
              <div className="mt-2 h-16 rounded-md relative overflow-hidden bg-background/50 grid place-items-center">
                <RadarSweep small />
              </div>
              <div className="text-[10px] text-muted-foreground mt-2">Last Updated: {time}</div>
            </div>
          </aside>

          {/* MAIN */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <h1 className="text-2xl font-bold">Welcome back, {user?.user_metadata?.full_name?.split(" ")[0] ?? "Officer"}</h1>
                <p className="text-sm text-muted-foreground">Your monitoring zone is synced to your location.</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Pill icon={<MapPin size={12} />} label={pos?.place ?? "Locating…"} />
                <Pill icon={<Satellite size={12} />} label="ISRO SATNET" sub="LINK: SECURE" />
                <button className="relative p-2 rounded-full border border-border hover:bg-secondary">
                  <Bell size={14} />
                  <span className="absolute -top-1 -right-1 w-4 h-4 text-[9px] grid place-items-center bg-destructive text-destructive-foreground rounded-full">2</span>
                </button>
                <Pill avatar={(user?.email ?? "OC")[0].toUpperCase()} label={user?.user_metadata?.full_name ?? "Officer"} sub="Command Access" />
              </div>
            </div>

            {/* Live map panel */}
            <div className="glass rounded-2xl p-5 relative overflow-hidden min-h-[460px]">
              <div className="absolute inset-0 starfield opacity-60" />
              <div className="relative">
                <div className="flex items-start gap-3 max-w-md glass rounded-xl p-3 mb-4 border-[color:var(--cyan)]/40 border">
                  <div className="w-14 h-14 shrink-0"><RadarSweep small /></div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-[color:var(--cyan)]">Initialize Local GPS</div>
                    <div className="text-sm mt-0.5">
                      {phase === "locating" ? "Acquiring satellites… Locking coordinates…" : pos ? `Locked to ${pos.place}` : "Tap Locate me to begin"}
                    </div>
                  </div>
                </div>

                <div className="relative h-72 rounded-xl grid place-items-center">
                  <div className="absolute inset-0 grid place-items-center opacity-50">
                    <RadarSweep />
                  </div>
                  {phase === "ready" && pos && (
                    <div className="relative text-center">
                      <div className="text-4xl font-bold text-[color:var(--cyan)] text-glow tracking-wider">{(pos.place.split(",")[0] || "HOME").toUpperCase()}</div>
                      <div className="text-xs text-muted-foreground mt-1">{wx?.description ?? "—"} · {wx ? `${Math.round(wx.temp)}°C` : "..."}</div>
                    </div>
                  )}
                  {phase === "locating" && (
                    <div className="relative text-center">
                      <Loader2 className="animate-spin mx-auto text-[color:var(--cyan)]" />
                      <div className="text-xs text-muted-foreground mt-2">Acquiring satellites…</div>
                    </div>
                  )}
                  {phase === "error" && (
                    <div className="relative text-center max-w-xs">
                      <AlertTriangle className="mx-auto text-destructive" />
                      <div className="text-sm font-semibold mt-2">Couldn't lock GPS signal</div>
                      <div className="text-xs text-muted-foreground mt-1">Check location permissions or your network and try again.</div>
                      <button onClick={locate} className="mt-3 px-4 py-1.5 rounded-full bg-[color:var(--orange)] text-[color:var(--accent-foreground)] text-xs font-semibold">Retry</button>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex justify-between text-[11px] text-muted-foreground">
                  <span>{pos ? `${pos.lat.toFixed(4)}° N, ${pos.lon.toFixed(4)}° E` : "—"}</span>
                  <span>Accuracy: {pos?.accuracy ?? "—"}m 🔒</span>
                  <span>Elevation: {pos?.elevation ?? "—"}m</span>
                </div>
              </div>
            </div>

            {/* Saved regions + alert subs */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3"><Heart size={14} className="text-[color:var(--orange)]" /><span className="font-semibold text-sm">Saved regions</span></div>
                <div className="space-y-2">
                  {savedRegions.map((r) => (
                    <div key={r} className="flex items-center justify-between px-3 py-2 rounded-lg border border-[color:var(--cyan)]/30 bg-background/40">
                      <span className="text-sm font-medium text-foreground">{r}</span>
                      <button onClick={() => removeRegion(r)} className="text-xs text-foreground/70 hover:text-destructive flex items-center gap-1"><Trash2 size={12} />Remove</button>
                    </div>
                  ))}
                  {savedRegions.length === 0 && <div className="text-xs text-muted-foreground">No saved regions yet.</div>}
                </div>
              </div>
              <div className="glass rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3"><Bell size={14} className="text-[color:var(--orange)]" /><span className="font-semibold text-sm">Alert subscriptions</span></div>
                <div className="flex flex-wrap gap-2">
                  {ALERT_SUBS.map((a) => (
                    <button key={a} onClick={() => setSubs(s => ({ ...s, [a]: !s[a] }))}
                      className={`text-xs px-3 py-1.5 rounded-full border flex items-center gap-1.5 ${subs[a] ? "border-[color:var(--orange)]/60 bg-[color:var(--orange)]/10" : "border-border"}`}>
                      <span className={`w-3 h-3 rounded-sm border ${subs[a] ? "bg-[color:var(--orange)] border-[color:var(--orange)]" : "border-muted-foreground"}`} />
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            <div className="glass rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 border-b border-border">
                <div className="text-xs font-semibold">Local Map · {pos?.place.split(",")[0] ?? "—"}</div>
                <span className="text-[10px] bg-[color:var(--cyan)]/20 text-[color:var(--cyan)] px-2 py-0.5 rounded">LIVE 🔒</span>
              </div>
              <div className="aspect-[4/3] relative bg-background"
                style={{ background: "radial-gradient(circle at 60% 50%, rgba(255,89,49,0.5), transparent 35%), radial-gradient(circle at 55% 45%, rgba(247,196,30,0.5), transparent 25%), radial-gradient(circle at 50% 40%, rgba(50,180,255,0.4), transparent 40%), #0a1426" }}>
                <div className="absolute top-2 right-2 text-[9px] text-white/70 bg-black/40 px-1.5 py-0.5 rounded">mm/hr</div>
              </div>
            </div>

            <div className="glass rounded-2xl p-4">
              <div className="text-xs font-semibold mb-2">T+1 Local Forecast</div>
              <div className="flex items-center gap-2 mb-2">
                <Cloud className="text-[color:var(--cyan)]" size={28} />
                <div>
                  <div className="text-sm">{pos?.place ?? "—"}</div>
                  <div className="text-[10px] text-muted-foreground">{wx?.description ?? "Loading…"}</div>
                </div>
              </div>
              <div className="flex items-end justify-between mt-2">
                <div className="text-xs text-muted-foreground">Expected localized rainfall<br />over the next 48 hours</div>
                <div className="text-4xl font-bold text-[color:var(--cyan)]">{wx ? Math.round(wx.rain * 10) : 15}<span className="text-xs ml-1">mm</span></div>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-3 text-[10px]">
                <Mini icon={<Droplets size={12} />} label="Humidity" value={`${wx?.humidity ?? 78}%`} />
                <Mini icon={<Thermometer size={12} />} label="Max Temp" value={`${wx ? Math.round(wx.temp + 2) : 32}°C`} />
                <Mini icon={<Thermometer size={12} />} label="Min Temp" value={`${wx ? Math.round(wx.temp - 6) : 24}°C`} />
                <Mini icon={<Wind size={12} />} label="Wind" value={`${wx ? Math.round(wx.windSpeed) : 18} km/h`} />
              </div>
              <div className="mt-3 flex justify-between text-[9px] text-muted-foreground">
                <span>Source: IMD &amp; ISRO Model Blend</span><span>Updated: {time}</span>
              </div>
            </div>

            <div className="glass rounded-2xl p-4 border-destructive/40">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold">Hyper-Local Alert</span>
                <span className="text-[9px] bg-destructive/20 text-destructive border border-destructive/40 px-1.5 py-0.5 rounded">HIGH PRIORITY</span>
              </div>
              <div className="flex gap-2">
                <AlertTriangle className="text-destructive shrink-0" />
                <div className="text-xs">Thunderstorm with lightning expected in {pos?.place.split(",")[0] ?? "your area"} and surroundings.</div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3 text-[10px]">
                <div><div className="text-muted-foreground">Valid Until</div><div>Today · 20:00 IST</div></div>
                <div><div className="text-muted-foreground">Area Affected</div><div>{pos?.place ?? "—"} +4 districts</div></div>
              </div>
              <button className="mt-3 w-full py-2 rounded-lg bg-destructive/20 border border-destructive/40 text-destructive text-xs font-semibold">View Safety Guidelines →</button>
            </div>
          </div>
        </div>

        {/* Status strip */}
        <div className="glass rounded-2xl p-4 mt-5 grid grid-cols-2 md:grid-cols-5 gap-4 items-center text-xs">
          <div>
            <div className="font-bold text-sm">ISRO BHUVAN 2.0</div>
            <div className="text-[10px] text-muted-foreground">Secure · Reliable · Advanced</div>
          </div>
          <Status icon={<ShieldCheck size={14} />} label="Data Integrity" value="100% Verified" />
          <Status icon={<Satellite size={14} />} label="Satellite Coverage" value="100% Active" />
          <Status icon={<RadarIcon size={14} />} label="Uptime" value="99.98%" />
          <Status icon={<Satellite size={14} />} label="Next Pass" value={`00:${mm}:${ss}`} sub="Resourcesat-2A" />
        </div>

        {!user && (
          <div className="mt-4 text-center text-sm text-muted-foreground">
            <Link to="/auth" className="text-[color:var(--orange)] underline">Sign in</Link> to save regions and customize alerts.
            <span className="ml-1">Tick {tick}s</span>
          </div>
        )}
      </div>
    </div>
  );
}

function RadarSweep({ small }: { small?: boolean }) {
  const size = small ? "w-full h-full" : "w-56 h-56";
  return (
    <div className={`relative ${size} rounded-full border border-[color:var(--cyan)]/30`}>
      <div className="absolute inset-2 rounded-full border border-[color:var(--cyan)]/20" />
      <div className="absolute inset-6 rounded-full border border-[color:var(--cyan)]/20" />
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <div className="absolute inset-0 radar-sweep origin-center" style={{
          background: "conic-gradient(from 0deg, transparent 0deg, color-mix(in oklab, var(--cyan) 50%, transparent) 30deg, transparent 60deg)",
        }} />
      </div>
      <div className="absolute left-1/2 top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--cyan)] glow-cyan" />
    </div>
  );
}

function Pill({ icon, avatar, label, sub }: { icon?: React.ReactNode; avatar?: string; label: string; sub?: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-background/40">
      {avatar ? <div className="w-6 h-6 rounded-full bg-[color:var(--orange)] text-[color:var(--accent-foreground)] grid place-items-center text-[10px] font-bold">{avatar}</div> : icon}
      <div className="leading-tight">
        <div className="text-xs">{label}</div>
        {sub && <div className="text-[9px] text-muted-foreground tracking-wider">{sub}</div>}
      </div>
    </div>
  );
}
function Mini({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-md border border-border px-2 py-1.5">
      <div className="flex items-center gap-1 text-muted-foreground">{icon}{label}</div>
      <div className="font-semibold text-xs mt-0.5">{value}</div>
    </div>
  );
}
function Status({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="text-[color:var(--cyan)]">{icon}</div>
      <div>
        <div className="text-muted-foreground text-[10px]">{label}</div>
        <div className="font-semibold text-xs">{value}</div>
        {sub && <div className="text-[9px] text-muted-foreground">{sub}</div>}
      </div>
    </div>
  );
}

async function reverseGeocode(lat: number, lon: number): Promise<string> {
  const r = await fetch(`https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`);
  if (!r.ok) throw new Error("rg");
  const j = await r.json();
  const res = j.results?.[0];
  return res ? `${res.name}, ${res.admin1 ?? res.country ?? ""}`.replace(/,\s*$/, "") : "Your location";
}
