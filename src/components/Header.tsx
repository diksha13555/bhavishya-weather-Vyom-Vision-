import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { Languages, LogOut, User as UserIcon, Radar, Sun, Moon } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useI18n, ACTIVE_LANGS, SOON_LANGS } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { useState } from "react";
import logoImg from "@/assets/earth.jpg";

export function Header() {
  const { location } = useRouterState();
  const { user, signOut } = useAuth();
  const { lang, setLang, t } = useI18n();
  const { theme, toggle: toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [openLang, setOpenLang] = useState(false);
  const [openUser, setOpenUser] = useState(false);

  const current = ACTIVE_LANGS.find((l) => l.code === lang) ?? ACTIVE_LANGS[0];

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

  return (
    <header className="sticky top-0 z-50 glass border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 min-w-0">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[color:var(--orange)]/60 glow-orange">
            <img src={logoImg} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="leading-tight">
            <div className="font-bold text-sm">VyomVision</div>
            <div className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">India Climate Digital Twin</div>
          </div>
        </Link>

        <nav className="flex items-center gap-1 min-w-0 overflow-x-auto no-scrollbar flex-1 justify-center">
          {link("/", t("overview"))}
          {link("/dashboard", t("states"))}
          {link("/risk", t("risk"))}
          {link("/simulator", t("simulator"))}
          {link("/instruments", t("instruments"))}
          {link("/me", user ? t("myRegion") : t("locateMe"))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-1.5 rounded-full border border-border hover:bg-secondary"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <div className="relative">
            <button
              onClick={() => setOpenLang((v) => !v)}
              className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-full border border-border hover:bg-secondary"
            >
              <Languages size={14} /> {current.short}
            </button>
            {openLang && (
              <div className="absolute right-0 mt-1 glass rounded-lg p-1 max-h-64 overflow-y-auto w-48 z-50">
                {ACTIVE_LANGS.map((l) => (
                  <button key={l.code} onClick={() => { setLang(l.code); setOpenLang(false); }}
                    className={`w-full text-left px-2.5 py-1.5 rounded text-sm hover:bg-secondary ${lang===l.code?"text-[color:var(--orange)]":""}`}>
                    {l.label}
                  </button>
                ))}
                <div className="mt-1 pt-1 border-t border-border">
                  <div className="px-2.5 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">{t("comingSoon")}</div>
                  {SOON_LANGS.map((l) => (
                    <div key={l} className="px-2.5 py-1.5 text-sm text-muted-foreground/50 cursor-not-allowed">{l}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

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
                    <UserIcon size={14} /> {t("profile")}
                  </Link>
                  <button onClick={async () => { setOpenUser(false); await signOut(); navigate({ to: "/" }); }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded text-sm hover:bg-secondary text-left">
                    <LogOut size={14} /> {t("logOut")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/auth" className="text-xs px-3.5 py-2 rounded-full bg-[color:var(--orange)] text-[color:var(--accent-foreground)] font-semibold glow-orange flex items-center gap-1.5">
              <Radar size={13} /> {t("signIn")}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
