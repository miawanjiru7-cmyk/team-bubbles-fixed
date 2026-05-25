import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="tb-gradient text-[color:var(--tb-ivory)] mt-24">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-full bg-[color:var(--tb-gold)]/20 ring-1 ring-[color:var(--tb-gold)]/60 grid place-items-center font-display text-lg text-[color:var(--tb-gold)]">
              TB
            </div>
            <span className="font-display text-2xl">Team Bubbles</span>
          </div>
          <p className="text-sm text-[color:var(--tb-ivory)]/80 leading-relaxed">
            A trusted land-owning community building generational value through transparency, unity, and sustainable development.
          </p>
        </div>

        <div>
          <h4 className="font-display text-xl mb-4 text-[color:var(--tb-gold)]">Explore</h4>
          <ul className="space-y-2 text-sm">
            {[
              ["About", "/about"],
              ["Projects", "/projects"],
              ["Membership", "/membership"],
              ["Gallery", "/gallery"],
              ["Contact", "/contact"],
            ].map(([l, to]) => (
              <li key={to}>
                <Link to={to} className="hover:text-[color:var(--tb-gold)] transition">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl mb-4 text-[color:var(--tb-gold)]">Members</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/login" className="hover:text-[color:var(--tb-gold)]">Member Login</Link></li>
            <li><Link to="/dashboard" className="hover:text-[color:var(--tb-gold)]">Member Portal</Link></li>
            <li><Link to="/admin" className="hover:text-[color:var(--tb-gold)]">Admin Dashboard</Link></li>
            <li><Link to="/membership" className="hover:text-[color:var(--tb-gold)]">Join Team Bubbles</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl mb-4 text-[color:var(--tb-gold)]">Get in touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 text-[color:var(--tb-gold)]" /> Nairobi, Kenya · Projects in Nanyuki</li>
            <li className="flex items-start gap-2"><Phone size={16} className="mt-0.5 text-[color:var(--tb-gold)]" /> +254 700 000 000</li>
            <li className="flex items-start gap-2"><Mail size={16} className="mt-0.5 text-[color:var(--tb-gold)]" /> info@teambubbles.co.ke</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[color:var(--tb-gold)]/20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-[color:var(--tb-ivory)]/70">
          <span>© {new Date().getFullYear()} Team Bubbles Community. All rights reserved.</span>
          <span>Built with transparency · Nairobi · Nanyuki</span>
        </div>
      </div>
    </footer>
  );
}
