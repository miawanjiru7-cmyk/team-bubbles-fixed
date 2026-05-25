import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, Mail, ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  const nav = useNavigate();
  const [role, setRole] = useState<"member" | "admin">("member");

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[color:var(--tb-ivory)]">
      <div className="relative hidden lg:block">
        <img src={hero} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--tb-forest)]/90 to-[color:var(--tb-forest)]/40" />
        <div className="relative h-full p-14 flex flex-col justify-between text-[color:var(--tb-ivory)]">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[color:var(--tb-gold)]/20 ring-1 ring-[color:var(--tb-gold)] grid place-items-center font-display text-lg text-[color:var(--tb-gold)]">TB</div>
            <span className="font-display text-2xl">Team Bubbles</span>
          </Link>
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-3">Members Portal</div>
            <h2 className="font-display text-4xl leading-tight max-w-md">Your community. Your contributions. Your land.</h2>
            <p className="mt-4 text-[color:var(--tb-ivory)]/80 max-w-md">Securely access your statements, documents and project updates.</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-full tb-gradient grid place-items-center font-display text-lg text-[color:var(--tb-gold)]">TB</div>
            <span className="font-display text-xl text-[color:var(--tb-forest)]">Team Bubbles</span>
          </Link>
          <h1 className="font-display text-4xl text-[color:var(--tb-forest)]">Welcome back</h1>
          <p className="text-[color:var(--tb-charcoal)]/70 mt-2">Sign in to your members portal.</p>

          <div className="mt-7 grid grid-cols-2 p-1 bg-[color:var(--tb-beige)]/30 rounded-full text-sm">
            {(["member", "admin"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-4 py-2 rounded-full transition font-medium capitalize ${
                  role === r ? "bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)]" : "text-[color:var(--tb-forest)]"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              nav({ to: role === "admin" ? "/admin" : "/dashboard" });
            }}
            className="mt-6 space-y-4"
          >
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70">Email</span>
              <div className="mt-1.5 relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[color:var(--tb-charcoal)]/50" />
                <input type="email" required defaultValue={role === "admin" ? "admin@teambubbles.co.ke" : "member@teambubbles.co.ke"} className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[color:var(--tb-beige)] focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40" />
              </div>
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70">Password</span>
              <div className="mt-1.5 relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[color:var(--tb-charcoal)]/50" />
                <input type="password" required defaultValue="••••••••" className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[color:var(--tb-beige)] focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40" />
              </div>
            </label>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-[color:var(--tb-charcoal)]/70">
                <input type="checkbox" className="accent-[color:var(--tb-forest)]" /> Remember me
              </label>
              <a href="#" className="text-[color:var(--tb-forest)] hover:text-[color:var(--tb-gold)]">Forgot password?</a>
            </div>
            <button className="w-full py-3.5 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold flex items-center justify-center gap-2 hover:-translate-y-0.5 transition shadow">
              Sign in <ArrowRight size={16} />
            </button>
          </form>

          <p className="text-sm text-center mt-6 text-[color:var(--tb-charcoal)]/70">
            Not a member yet? <Link to="/membership" className="text-[color:var(--tb-forest)] font-semibold hover:text-[color:var(--tb-gold)]">Apply to join</Link>
          </p>
          <p className="text-xs text-center mt-8 text-[color:var(--tb-charcoal)]/50">
            Demo portal — authentication will be wired to Lovable Cloud.
          </p>
        </div>
      </div>
    </div>
  );
}
