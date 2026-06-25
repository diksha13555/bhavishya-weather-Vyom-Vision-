import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MapPin, Loader2 } from "lucide-react";
import { fetchWeather, type Weather } from "@/lib/weather";

export const Route = createFileRoute("/me")({
  head: () => ({
    meta: [
      { title: "Locate Me · ClimateVerse" },
      { name: "description", content: "Your personal climate dashboard for your current location." },
    ],
  }),
  component: Me,
});

function Me() {
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [w, setW] = useState<Weather | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const locate = () => {
    setErr(null);
    if (!navigator.geolocation) {
      setErr("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => setCoords({ lat: p.coords.latitude, lon: p.coords.longitude }),
      (e) => setErr(e.message),
    );
  };

  useEffect(() => {
    if (!coords) return;
    fetchWeather(coords.lat, coords.lon).then(setW).catch((e) => setErr(e.message));
  }, [coords]);

  return (
    <div className="starfield min-h-[calc(100vh-3.5rem)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <MapPin className="text-[color:var(--orange)]" /> Locate Me
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Real-time weather for your exact position.</p>

        {!coords && (
          <button
            onClick={locate}
            className="mt-6 px-5 py-3 rounded-xl bg-[color:var(--orange)] text-[color:var(--accent-foreground)] glow-orange font-semibold"
          >
            Detect my location
          </button>
        )}

        {err && <div className="mt-4 text-sm text-destructive">{err}</div>}

        {coords && !w && (
          <div className="mt-6 flex items-center gap-2 text-muted-foreground">
            <Loader2 className="animate-spin" size={16} /> Reading satellite feeds…
          </div>
        )}

        {w && coords && (
          <div className="mt-6 glass rounded-2xl p-6">
            <div className="text-xs text-muted-foreground">
              {coords.lat.toFixed(3)}°, {coords.lon.toFixed(3)}°
            </div>
            <div className="mt-2 text-6xl font-bold text-[color:var(--cyan)] text-glow">{Math.round(w.temp)}°</div>
            <div className="text-sm text-muted-foreground">{w.description} · feels like {Math.round(w.feelsLike)}°</div>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
              <Stat label="Humidity" value={`${w.humidity}%`} />
              <Stat label="Wind" value={`${w.windSpeed.toFixed(1)} km/h`} />
              <Stat label="Rain" value={`${w.rain} mm`} />
              <Stat label="Cloud" value={`${w.cloud}%`} />
              <Stat label="Pressure" value={`${Math.round(w.pressure)} hPa`} />
              <Stat label="Heat idx" value={`${Math.round(w.feelsLike)}°C`} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-background/30 px-3 py-2">
      <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className="font-semibold mt-0.5">{value}</div>
    </div>
  );
}
