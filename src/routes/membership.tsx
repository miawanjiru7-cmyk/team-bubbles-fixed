import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicLayout, Section } from "@/components/site/PublicLayout";
import { Check, Download, ChevronDown } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/membership")({ component: Membership });

const benefits = [
  "Co-ownership of premium, well-vetted land assets",
  "Voting rights at General Meetings",
  "Transparent monthly financial statements",
  "Access to the Members Portal & document vault",
  "Priority allocation in new developments",
  "Community welfare and support network",
];

const steps = [
  { n: 1, title: "Apply", body: "Submit your membership application form with valid ID." },
  { n: 2, title: "Onboard", body: "Pay the one-time joining fee and review the constitution." },
  { n: 3, title: "Contribute", body: "Start monthly contributions of KSh 2,000." },
  { n: 4, title: "Participate", body: "Attend meetings, vote on decisions and join site visits." },
];

const faqs = [
  { q: "How much is the monthly contribution?", a: "Each member contributes KSh 2,000 every month, payable by the 5th of each month." },
  { q: "Is there a joining fee?", a: "Yes — a one-time registration fee covers onboarding, member documentation and welfare contribution. Current fee is shared during onboarding." },
  { q: "What happens if I miss a contribution?", a: "Arrears are tracked transparently on your dashboard. Members in arrears for over 3 months may lose voting rights until cleared, per the constitution." },
  { q: "Can I exit the group?", a: "Yes. Exit terms are defined in the constitution and require a written notice. Refundable contributions are processed per the exit schedule." },
  { q: "How is the money safeguarded?", a: "Funds are held in a dedicated group bank account with multi-signatory access (Chairperson, Secretary, Treasurer) and reconciled monthly." },
];

function Membership() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <PublicLayout>
      <section className="tb-gradient text-[color:var(--tb-ivory)] py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-4">Membership</div>
          <h1 className="font-display text-5xl md:text-6xl max-w-3xl leading-tight">
            Become part of a community that builds with discipline.
          </h1>
          <p className="mt-6 max-w-2xl text-[color:var(--tb-ivory)]/85 text-lg">
            Membership in Team Bubbles is a long-term commitment to shared growth — small, consistent contributions that compound into real land ownership.
          </p>
        </div>
      </section>

      <Section eyebrow="What You Get" title="Member benefits">
        <div className="grid md:grid-cols-2 gap-4">
          {benefits.map((b) => (
            <div key={b} className="bg-white rounded-xl p-5 border border-[color:var(--tb-beige)]/60 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[color:var(--tb-gold)]/20 text-[color:var(--tb-forest)] grid place-items-center shrink-0">
                <Check size={16} />
              </div>
              <span className="text-[color:var(--tb-charcoal)]/85">{b}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Contribution" title="Simple. Predictable. Transparent.">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1 rounded-3xl tb-gradient text-[color:var(--tb-ivory)] p-8 tb-shadow">
            <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--tb-gold)]">Monthly Contribution</div>
            <div className="mt-3 font-display text-5xl">KSh 2,000</div>
            <div className="text-sm text-[color:var(--tb-ivory)]/80 mt-2">per member · due by the 5th</div>
            <div className="mt-6 pt-6 border-t border-[color:var(--tb-gold)]/30 text-sm leading-relaxed">
              Contributions fund land acquisition, infrastructure development and community welfare. Every shilling is accounted for on your dashboard.
            </div>
          </div>
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-4">
            {steps.map((s) => (
              <div key={s.n} className="bg-white rounded-2xl p-6 border border-[color:var(--tb-beige)]/60">
                <div className="w-10 h-10 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] grid place-items-center font-display text-xl font-semibold mb-3">
                  {s.n}
                </div>
                <h4 className="font-display text-xl text-[color:var(--tb-forest)]">{s.title}</h4>
                <p className="text-sm text-[color:var(--tb-charcoal)]/75 mt-1">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section eyebrow="Eligibility" title="Who can join">
        <div className="bg-white rounded-2xl p-8 border border-[color:var(--tb-beige)]/60 tb-shadow grid md:grid-cols-2 gap-6">
          <ul className="space-y-3 text-[color:var(--tb-charcoal)]/85">
            {[
              "Kenyan citizen or resident, 18 years or older",
              "Valid national ID or passport",
              "Commitment to monthly contributions",
              "Endorsement by an existing member (where applicable)",
              "Agreement to abide by the constitution",
            ].map((r) => (
              <li key={r} className="flex items-start gap-2">
                <Check size={18} className="mt-0.5 text-[color:var(--tb-gold)]" /> {r}
              </li>
            ))}
          </ul>
          <div className="bg-[color:var(--tb-beige)]/30 rounded-2xl p-6 border border-[color:var(--tb-beige)]/60">
            <h4 className="font-display text-xl text-[color:var(--tb-forest)] mb-3">Downloadable Forms</h4>
            {["Membership Application Form", "Standing Order Mandate", "Constitution (2024)"].map((f) => (
              <a key={f} href="#" className="flex items-center justify-between py-3 border-b border-[color:var(--tb-beige)]/60 last:border-0 hover:text-[color:var(--tb-gold)] transition">
                <span className="text-sm">{f}</span>
                <Download size={16} />
              </a>
            ))}
          </div>
        </div>
      </Section>

      <Section eyebrow="FAQs" title="Frequently asked questions">
        <div className="max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-semibold text-[color:var(--tb-forest)]">{f.q}</span>
                <ChevronDown
                  size={20}
                  className={`text-[color:var(--tb-gold)] transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && <div className="px-5 pb-5 text-[color:var(--tb-charcoal)]/80 leading-relaxed">{f.a}</div>}
            </div>
          ))}
        </div>

        <div className="mt-10 flex gap-3">
          <Link to="/contact" className="px-6 py-3 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold hover:-translate-y-0.5 transition shadow">
            Apply to Join
          </Link>
          <Link to="/login" className="px-6 py-3 rounded-full border border-[color:var(--tb-forest)] text-[color:var(--tb-forest)] font-semibold hover:bg-[color:var(--tb-forest)]/5 transition">
            Member Login
          </Link>
        </div>
      </Section>
    </PublicLayout>
  );
}
