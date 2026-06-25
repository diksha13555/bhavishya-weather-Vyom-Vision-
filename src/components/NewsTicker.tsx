const ITEMS = [
  "🌧️ Heavy rain in Kerala — flood watch at 40%",
  "🌡️ Heatwave alert: Rajasthan crosses 44°C this week",
  "🌪️ Cyclone forming in Bay of Bengal — Odisha on standby",
  "💨 AQI severe across Delhi-NCR — outdoor exposure advised low",
  "❄️ Snowfall reported in Kashmir & Himachal upper reaches",
  "🌊 Coastal Tamil Nadu: high tide warning until 2200 IST",
  "🛰️ ISRO INSAT-3DR: Cloud burst tracked over Uttarakhand",
];

export function NewsTicker() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="border-y border-border bg-background/60 backdrop-blur-md overflow-hidden">
      <div className="flex ticker-track whitespace-nowrap py-2 text-sm">
        {doubled.map((t, i) => (
          <span key={i} className="px-8 text-muted-foreground">
            <span className="text-[color:var(--orange)] font-semibold mr-2">LIVE</span>{t}
          </span>
        ))}
      </div>
    </div>
  );
}
