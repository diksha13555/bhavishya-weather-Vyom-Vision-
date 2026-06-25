import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Globe2, Mail, Lock } from "lucide-react";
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
  return (
    <div className="starfield min-h-[calc(100vh-3.5rem)] grid lg:grid-cols-2 items-center">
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
          <p className="text-xs text-muted-foreground mt-1">
            Personalized dashboard, saved regions, alerts.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Auth requires Lovable Cloud — coming next iteration."); }} className="mt-5 space-y-3">
            <Field icon={<Mail size={14} />} type="email" placeholder="you@isro.gov" />
            <Field icon={<Lock size={14} />} type="password" placeholder="••••••••" />
            <button className="w-full py-2.5 rounded-lg bg-[color:var(--orange)] text-[color:var(--accent-foreground)] font-semibold glow-orange">
              {mode === "signin" ? "Sign in" : "Sign up"}
            </button>
          </form>

          <button className="mt-3 w-full py-2.5 rounded-lg border border-border hover:bg-secondary text-sm">
            Continue with Google
          </button>

          <button
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="mt-4 text-xs text-muted-foreground hover:text-foreground w-full"
          >
            {mode === "signin" ? "Need an account? Sign up" : "Have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 bg-background/50 border border-border rounded-lg px-3">
      <span className="text-muted-foreground">{icon}</span>
      <input {...props} className="flex-1 bg-transparent py-2.5 outline-none text-sm" />
    </div>
  );
}
