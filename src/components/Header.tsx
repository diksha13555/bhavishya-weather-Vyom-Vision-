import { Link, useRouterState } from "@tanstack/react-router";
import { Moon, Sun, Globe2, Languages } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { LANGUAGES } from "@/lib/india-data";
import { useState } from "react";

export function Header() {
  const { theme, toggle } = useTheme();
  const { location } = useRouterState();
  const [lang, setLang] = useState("English");
  const [openLang, setOpenLang] = useState(false);

  const link = (to: string, label: string) => (
    <Link
      to={to}
      className={`text-sm px-3 py-1.5 rounded-md transition hover:text-foreground ${
        location.pathname === to ? "text-foreground bg-secondary" : "text-muted-foreground"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 glass border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Globe2 className="text-[color:var(--cyan)]" size={22} />
          <span className="font-bold tracking-tight">ClimateVerse</span>
          <span className="hidden sm:inline text-[10px] uppercase tracking-widest text-muted-foreground border border-border rounded px-1.5 py-0.5 ml-1">ISRO</span>
        </Link>

        <nav className="flex items-center gap-1">
          {link("/", "Map")}
          {link("/dashboard", "Dashboard")}
          {link("/simulator", "What-If")}
          {link("/me", "Locate Me")}
          {link("/auth", "Sign in")}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setOpenLang((v) => !v)}
              className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-md border border-border hover:bg-secondary"
            >
              <Languages size={14} /> {lang}
            </button>
            {openLang && (
              <div className="absolute right-0 mt-1 glass rounded-lg p-1 max-h-72 overflow-y-auto w-40 z-50">
                {LANGUAGES.map((l) => (
                  <button
                    key={l}
                    onClick={() => { setLang(l); setOpenLang(false); }}
                    className="w-full text-left px-2 py-1.5 rounded text-sm hover:bg-secondary"
                  >
                    {l}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={toggle}
            className="p-2 rounded-md border border-border hover:bg-secondary"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
