import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { Moon, Sun, Languages, LogOut, User as UserIcon, Radar } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import logoImg from "@/assets/earth.jpg";

const ACTIVE_LANGS = [
  "English","Hindi","Tamil","Kannada","Telugu","Malayalam",
  "Marathi","Gujarati","Odia","Bengali","Assamese","Punjabi",
];
const SOON_LANGS = ["Manipuri","Mizo","Kashmiri","Nyishi"];

export function Header() {
  const { theme, toggle } = useTheme();
  const { location } = useRouterState();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [lang, setLang] = useState("English");
  const [openLang, setOpenLang] = useState(false);
  const [openUser, setOpenUser] = useState(false);

  const link = (to: string, label: string) => (
    <Link
      to={to}
      className={`text-sm px-3 py-1.5 rounded-full transition whitespace-nowrap ${
        location.pathname === to
          ? "text-[color:var(--orange)] border border-[color:var(--orange)]/60 bg-[color:var(--orange)]/10"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );

  const myRegionLabel = user ? "My Region" : "Locate Me";

  return (
    <header className="sticky top-0 z-50 glass border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[color:var(--orange)]/60 glow-orange">
            <img src={logoImg} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="leading-tight">
            <div className="font-bold text-sm">ClimateVerse</div>
            <div className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">India Climate Digital Twin</div>
          </div>
        </Link>

        <nav className="flex items-center gap-1.5">
          {link("/", "Overview")}
          {link("/dashboard", "States")}
          {link("/risk", "Risk model")}
          {link("/instruments", "Instruments")}
          {link("/me", myRegionLabel)}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setOpenLang((v) => !v)}
              className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-full border border-border hover:bg-secondary"
            >
              <Languages size={14} /> {lang === "English" ? "EN" : lang.slice(0,3)}
            </button>
            {openLang && (
              <div className="absolute right-0 mt-1 glass rounded-lg p-1 max-h-80 overflow-y-auto w-44 z-50">
                {ACTIVE_LANGS.map((l) => (
                  <button key={l} onClick={() => { setLang(l); setOpenLang(false); }}
                    className={`w-full text-left px-2.5 py-1.5 rounded text-sm hover:bg-secondary ${lang===l?"text-[color:var(--orange)]":""}`}>
                    {l}
                  </button>
                ))}
                <div className="mt-1 pt-1 border-t border-border">
                  <div className="px-2.5 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">Coming Soon</div>
                  {SOON_LANGS.map((l) => (
                    <div key={l} className="px-2.5 py-1.5 text-sm text-muted-foreground/50 cursor-not-allowed">{l}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button onClick={toggle} className="p-2 rounded-full border border-border hover:bg-secondary" aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {user ? (
            <div className="relative">
              <button onClick={() => setOpenUser((v) => !v)}
                className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-border hover:bg-secondary">
                <div className="w-7 h-7 rounded-full bg-[color:var(--orange)] text-[color:var(--accent-foreground)] grid place-items-center text-xs font-bold">
                  {(user.user_metadata?.full_name || user.email || "U").slice(0,1).toUpperCase()}
                </div>
                <span className="text-xs max-w-[120px] truncate">{user.user_metadata?.full_name || user.email}</span>
              </button>
              {openUser && (
                <div className="absolute right-0 mt-1 glass rounded-lg p-1 w-44 z-50">
                  <Link to="/me" onClick={() => setOpenUser(false)} className="flex items-center gap-2 px-2.5 py-2 rounded text-sm hover:bg-secondary">
                    <UserIcon size={14} /> Profile
                  </Link>
                  <button onClick={async () => { setOpenUser(false); await signOut(); navigate({ to: "/" }); }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded text-sm hover:bg-secondary text-left">
                    <LogOut size={14} /> Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/auth" className="text-xs px-3.5 py-2 rounded-full bg-[color:var(--orange)] text-[color:var(--accent-foreground)] font-semibold glow-orange flex items-center gap-1.5">
              <Radar size={13} /> Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
