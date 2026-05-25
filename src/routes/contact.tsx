import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout, Section } from "@/components/site/PublicLayout";
import { Mail, Phone, MapPin, MessageCircle, Clock, Facebook, Instagram, Twitter } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({ component: Contact });

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <PublicLayout>
      <section className="tb-gradient text-[color:var(--tb-ivory)] py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-4">Contact</div>
          <h1 className="font-display text-5xl md:text-6xl max-w-3xl">Talk to the Team Bubbles community.</h1>
          <p className="mt-6 max-w-2xl text-[color:var(--tb-ivory)]/85 text-lg">
            Questions about membership, projects or partnerships? We respond within 24 hours on business days.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-[1.2fr,1fr] gap-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="bg-white rounded-3xl p-8 md:p-10 tb-shadow border border-[color:var(--tb-beige)]/60"
          >
            <h3 className="font-display text-3xl text-[color:var(--tb-forest)] mb-2">Send us a message</h3>
            <p className="text-sm text-[color:var(--tb-charcoal)]/70 mb-6">All fields marked * are required.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full Name *" />
              <Field label="Email *" type="email" />
              <Field label="Phone" />
              <Field label="Subject *" />
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70 mb-1.5">Message *</label>
                <textarea rows={5} className="w-full px-4 py-3 rounded-xl bg-[color:var(--tb-beige)]/20 border border-[color:var(--tb-beige)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40" />
              </div>
            </div>
            <button className="mt-6 px-7 py-3.5 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold shadow hover:-translate-y-0.5 transition">
              {sent ? "Message sent ✓" : "Send Message"}
            </button>
          </form>

          <div className="space-y-4">
            {[
              { icon: <MapPin />, t: "Office", v: "Westlands, Nairobi · Kenya" },
              { icon: <Phone />, t: "Phone", v: "+254 700 000 000 / +254 720 000 000" },
              { icon: <Mail />, t: "Email", v: "info@teambubbles.co.ke" },
              { icon: <Clock />, t: "Office Hours", v: "Mon – Fri · 9:00 – 17:00 EAT" },
            ].map((c) => (
              <div key={c.t} className="bg-white rounded-2xl p-5 border border-[color:var(--tb-beige)]/60 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl tb-gradient text-[color:var(--tb-gold)] grid place-items-center shrink-0">{c.icon}</div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-[color:var(--tb-gold)] font-semibold">{c.t}</div>
                  <div className="text-[color:var(--tb-charcoal)] mt-0.5">{c.v}</div>
                </div>
              </div>
            ))}

            <a
              href="https://wa.me/254700000000"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-5 rounded-2xl bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold hover:-translate-y-0.5 transition shadow"
            >
              <MessageCircle /> Chat with us on WhatsApp
            </a>

            <div className="flex gap-3 pt-2">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-full border border-[color:var(--tb-beige)] grid place-items-center text-[color:var(--tb-forest)] hover:bg-[color:var(--tb-forest)] hover:text-[color:var(--tb-gold)] transition">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-3xl overflow-hidden tb-shadow border border-[color:var(--tb-beige)]/60">
          <iframe
            title="Team Bubbles office"
            src="https://www.openstreetmap.org/export/embed.html?bbox=36.7800%2C-1.2700%2C36.8200%2C-1.2500&layer=mapnik"
            className="w-full h-[400px] border-0"
            loading="lazy"
          />
        </div>
      </Section>
    </PublicLayout>
  );
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70 mb-1.5">{label}</label>
      <input
        type={type}
        className="w-full px-4 py-3 rounded-xl bg-[color:var(--tb-beige)]/20 border border-[color:var(--tb-beige)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40"
      />
    </div>
  );
}
