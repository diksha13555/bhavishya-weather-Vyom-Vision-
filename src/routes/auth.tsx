import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Globe2, Mail, Lock, User as UserIcon, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import earthImg from "@/assets/earth.jpg";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in · ClimateVerse" },
      { name: "description", content: "Sign in to your personal ClimateVerse dashboard." },
    ],
  }),
  component: Auth,
});

function Auth() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setErr("Enter a valid email address.");
    if (pw.length < 6) return setErr("Password must be at least 6 characters.");
    if (mode === "signup" && !name.trim()) return setErr("Please enter your name.");
    setBusy(true);
    const { error } = mode === "signin" ? await signIn(email, pw) : await signUp(name, email, pw);
    setBusy(false);
    if (error) return setErr(error);
    navigate({ to: "/me" });
  };

  return (
    <div className="starfield min-h-[calc(100vh-4rem)] grid lg:grid-cols-2 items-center">
      <div className="hidden lg:block relative h-full">
        <img src={earthImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background" />
      </div>

      <div className="px-6 py-12 lg:p-16">
        <div className="max-w-sm mx-auto glass rounded-2xl p-7">
          <div className="flex items-center gap-2 mb-1">
            <Globe2 className="text-[color:var(--cyan)]" />
            <span className="font-bold">ClimateVerse</span>
          </div>
          <h1 className="text-2xl font-bold mt-3">{mode === "signin" ? "Welcome back" : "Create account"}</h1>
          <p className="text-xs text-muted-foreground mt-1">Personalized dashboard, saved regions, alerts.</p>

          <form onSubmit={submit} className="mt-5 space-y-3">
            {mode === "signup" && (
              <Field icon={<UserIcon size={14} />} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
            )}
            <Field icon={<Mail size={14} />} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@isro.gov" />
            <Field icon={<Lock size={14} />} type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" />

            {err && <div className="text-xs text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-2 py-1.5">{err}</div>}

            <button disabled={busy}
              className="w-full py-2.5 rounded-lg bg-[color:var(--orange)] text-[color:var(--accent-foreground)] font-semibold glow-orange disabled:opacity-60 flex items-center justify-center gap-2">
              {busy && <Loader2 size={14} className="animate-spin" />}
              {mode === "signin" ? "Sign in" : "Sign up"}
            </button>
          </form>

          <button onClick={() => { setErr(null); setMode(mode === "signin" ? "signup" : "signin"); }}
            className="mt-4 text-xs text-muted-foreground hover:text-foreground w-full">
            {mode === "signin" ? "Need an account? Sign up" : "Have an account? Sign in"}
          </button>
          <Link to="/" className="mt-2 text-[11px] text-muted-foreground hover:text-foreground w-full block text-center">← Back to map</Link>
        </div>
      </div>
    </div>
  );
}

function Field({ icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 bg-background/50 border border-border rounded-lg px-3 focus-within:border-[color:var(--cyan)]">
      <span className="text-muted-foreground">{icon}</span>
      <input {...props} className="flex-1 bg-transparent py-2.5 outline-none text-sm" />
    </div>
  );
}
