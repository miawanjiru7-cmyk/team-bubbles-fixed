import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, LogOut, Search, X, Menu } from "lucide-react";
import { useState } from "react";

export type NavItem = { to: string; label: string; icon: React.ReactNode };

export function DashboardLayout({
  role,
  name,
  nav,
  children,
}: {
  role: string;
  name: string;
  nav: NavItem[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-[color:var(--tb-ivory)] flex">
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static z-40 inset-y-0 left-0 w-72 tb-gradient text-[color:var(--tb-ivory)] transform transition-transform duration-300 flex flex-col ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b border-[color:var(--tb-gold)]/20">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[color:var(--tb-gold)]/20 ring-1 ring-[color:var(--tb-gold)]/60 grid place-items-center font-display text-lg text-[color:var(--tb-gold)]">
              TB
            </div>
            <div>
              <div className="font-display text-xl">Team Bubbles</div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-[color:var(--tb-gold)]">{role} Portal</div>
            </div>
          </div>
          <button
            className="lg:hidden p-1 rounded-md text-[color:var(--tb-ivory)]/70 hover:text-[color:var(--tb-gold)]"
            onClick={() => setOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          {nav.map((n) => {
            const active = pathname === n.to && n.label === nav.find(x => x.to === pathname)?.label;
            return (
              <button
                key={n.label}
                onClick={() => setOpen(false)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                  active
                    ? "bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold shadow"
                    : "text-[color:var(--tb-ivory)]/90 hover:bg-white/10"
                }`}
              >
                {n.icon}
                {n.label}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-[color:var(--tb-gold)]/20">
          <Link to="/" className="flex items-center gap-2 text-sm text-[color:var(--tb-ivory)]/80 hover:text-[color:var(--tb-gold)] px-3 py-2">
            <LogOut size={16} /> Sign out
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-[color:var(--tb-beige)]/60 flex items-center px-5 lg:px-8 gap-4 sticky top-0 z-20">
          <button
            className="lg:hidden p-2 rounded-md border border-[color:var(--tb-beige)] hover:bg-[color:var(--tb-beige)]/30 transition"
            onClick={() => setOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} className="text-[color:var(--tb-forest)]" />
          </button>
          <div className="flex-1 max-w-md hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-[color:var(--tb-beige)]/30 border border-[color:var(--tb-beige)]/60">
            <Search size={16} className="text-[color:var(--tb-charcoal)]/60" />
            <input
              className="bg-transparent outline-none text-sm flex-1"
              placeholder="Search members, contributions, documents..."
            />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative p-2 rounded-full hover:bg-[color:var(--tb-beige)]/40">
              <Bell size={18} className="text-[color:var(--tb-forest)]" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[color:var(--tb-gold)]" />
            </button>
            <div className="flex items-center gap-3 pl-3 border-l border-[color:var(--tb-beige)]/60">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-semibold text-[color:var(--tb-forest)]">{name}</div>
                <div className="text-[10px] tracking-widest uppercase text-[color:var(--tb-gold)]">{role}</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-gold)] grid place-items-center font-semibold">
                {name
                  .split(" ")
                  .map((s) => s[0])
                  .join("")
                  .slice(0, 2)}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 p-5 lg:p-8 overflow-x-hidden">{children}</div>
      </div>
    </div>
  );
}
