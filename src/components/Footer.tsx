import { Link } from "@tanstack/react-router";
import { Globe2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  const sync = new Date().toLocaleString("en-IN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "short" });
  return (
    <footer className="border-t border-border mt-10 bg-background/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
        <div>
          <div className="flex items-center gap-2">
            <Globe2 className="text-[color:var(--cyan)]" size={18} />
            <span className="font-bold">ClimateVerse</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2 max-w-xs">{t("tagline")}</p>
        </div>

        <Col title={t("product")} items={[
          [t("overview"), "/"], [t("states"), "/dashboard"], [t("simulator"), "/simulator"],
          [t("instruments"), "/instruments"], [t("risk"), "/risk"],
        ]} />
        <Col title={t("dataSources")} items={[
          ["Open-Meteo", "https://open-meteo.com"],
          ["IMD", "https://mausam.imd.gov.in"],
          ["ISRO Bhuvan", "https://bhuvan.nrsc.gov.in"],
        ]} />
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">{t("sync")}</div>
          <div className="text-xs">{t("lastSync")}: <span className="text-[color:var(--cyan)]">{sync} IST</span></div>
          <p className="text-[10px] text-muted-foreground mt-2 max-w-xs">{t("disclaimer")}</p>
        </div>
      </div>
      <div className="border-t border-border py-3 text-center text-[10px] text-muted-foreground">
        © {new Date().getFullYear()} ClimateVerse · {t("poweredBy")}
      </div>
    </footer>
  );
}

function Col({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">{title}</div>
      <ul className="space-y-1.5 text-xs">
        {items.map(([label, href]) => (
          <li key={label}>
            {href.startsWith("/") ? (
              <Link to={href} className="text-muted-foreground hover:text-foreground">{label}</Link>
            ) : (
              <a href={href} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">{label}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
