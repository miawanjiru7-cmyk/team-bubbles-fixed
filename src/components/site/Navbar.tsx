import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/membership", label: "Membership" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[color:var(--tb-ivory)]/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-full tb-gradient grid place-items-center text-[color:var(--tb-gold)] font-display text-xl font-bold ring-1 ring-[color:var(--tb-gold)]/40">
            TB
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold text-[color:var(--tb-forest)]">Team Bubbles</div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-[color:var(--tb-gold)]">Community · Land · Trust</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  active
                    ? "bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)]"
                    : "text-[color:var(--tb-charcoal)] hover:bg-[color:var(--tb-beige)]/40"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <Link
            to="/login"
            className="px-4 py-2 text-sm font-medium text-[color:var(--tb-forest)] hover:text-[color:var(--tb-gold)] transition"
          >
            Member Login
          </Link>
          <Link
            to="/membership"
            className="px-5 py-2.5 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            Become a Member
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="lg:hidden p-2 rounded-md text-[color:var(--tb-forest)]"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[color:var(--tb-ivory)] border-t border-[color:var(--tb-beige)]/50 shadow-lg">
          <div className="px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="px-4 py-3 rounded-lg text-[color:var(--tb-charcoal)] hover:bg-[color:var(--tb-beige)]/30"
              >
                {l.label}
              </Link>
            ))}
            <div className="h-px bg-[color:var(--tb-beige)]/60 my-2" />
            <Link to="/login" className="px-4 py-3 rounded-lg font-medium text-[color:var(--tb-forest)]">
              Member Login
            </Link>
            <Link
              to="/membership"
              className="px-4 py-3 rounded-lg bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold text-center"
            >
              Become a Member
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
