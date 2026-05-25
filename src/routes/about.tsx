import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout, Section } from "@/components/site/PublicLayout";
import { ShieldCheck, Users, Scale, Sprout, HandHeart } from "lucide-react";

export const Route = createFileRoute("/about")({ component: About });

const values = [
  { icon: <ShieldCheck />, title: "Transparency", body: "Open books, open meetings, open decisions." },
  { icon: <Users />, title: "Unity", body: "We move together, decide together, win together." },
  { icon: <Scale />, title: "Accountability", body: "Every role has clear duties and reporting lines." },
  { icon: <Sprout />, title: "Sustainability", body: "We build for the next generation, not the next quarter." },
  { icon: <HandHeart />, title: "Shared Growth", body: "Every member rises with the community." },
];

const leadership = [
  { name: "James Mwangi", role: "Chairperson", bio: "12+ years guiding community investment groups in Kenya." },
  { name: "Grace Achieng", role: "Secretary", bio: "Custodian of records, minutes and member communications." },
  { name: "Daniel Kiprop", role: "Treasurer", bio: "Certified accountant overseeing finances and contributions." },
  { name: "Faith Wambui", role: "Committee Member", bio: "Lead on land acquisition, due diligence and titling." },
  { name: "Samuel Odhiambo", role: "Committee Member", bio: "Heads development, infrastructure and contractor liaison." },
  { name: "Mercy Njeri", role: "Committee Member", bio: "Welfare, community engagement and member onboarding." },
];

function About() {
  return (
    <PublicLayout>
      <section className="tb-gradient text-[color:var(--tb-ivory)] py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-4">Our Story</div>
          <h1 className="font-display text-5xl md:text-6xl max-w-3xl leading-tight">
            A community founded on land, discipline and shared promise.
          </h1>
          <p className="mt-6 max-w-2xl text-[color:var(--tb-ivory)]/85 text-lg leading-relaxed">
            Team Bubbles began as a small circle of friends in Nairobi committed to one simple idea: pool consistent contributions, buy good land and develop it transparently. Today we are a structured community with formal governance, multiple developments and a growing family of members.
          </p>
        </div>
      </section>

      <Section eyebrow="Mission" title="Why we exist" subtitle="To make trustworthy collective land ownership accessible to ordinary Kenyans — through disciplined savings, clear governance and long-term thinking.">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 tb-shadow border border-[color:var(--tb-beige)]/50">
            <h3 className="font-display text-2xl text-[color:var(--tb-forest)] mb-3">Long-term Vision</h3>
            <p className="text-[color:var(--tb-charcoal)]/75 leading-relaxed">
              To become Kenya's most trusted community-led land ownership organization, with developments across multiple counties and a model that other communities can replicate.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 tb-shadow border border-[color:var(--tb-beige)]/50">
            <h3 className="font-display text-2xl text-[color:var(--tb-forest)] mb-3">Governance Structure</h3>
            <p className="text-[color:var(--tb-charcoal)]/75 leading-relaxed">
              Members elect a Chairperson, Secretary and Treasurer, supported by a Committee with portfolios for land, development and welfare. Quarterly General Meetings ratify all major decisions.
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Our Values" title="The principles we refuse to compromise on">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {values.map((v) => (
            <div key={v.title} className="bg-white rounded-2xl p-6 tb-shadow border border-[color:var(--tb-beige)]/50 hover:-translate-y-1 transition">
              <div className="w-12 h-12 rounded-xl tb-gradient text-[color:var(--tb-gold)] grid place-items-center mb-4">{v.icon}</div>
              <h4 className="font-display text-xl text-[color:var(--tb-forest)]">{v.title}</h4>
              <p className="mt-2 text-sm text-[color:var(--tb-charcoal)]/70 leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Leadership" title="The people accountable to you">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {leadership.map((p) => (
            <div key={p.name} className="group bg-white rounded-2xl overflow-hidden tb-shadow border border-[color:var(--tb-beige)]/50 hover:-translate-y-1 transition">
              <div className="aspect-[4/3] tb-gradient grid place-items-center">
                <div className="w-28 h-28 rounded-full bg-[color:var(--tb-gold)]/20 ring-2 ring-[color:var(--tb-gold)] grid place-items-center font-display text-4xl text-[color:var(--tb-gold)]">
                  {p.name.split(" ").map((s) => s[0]).join("")}
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs tracking-[0.25em] uppercase text-[color:var(--tb-gold)] font-semibold">{p.role}</div>
                <h4 className="font-display text-2xl text-[color:var(--tb-forest)] mt-1">{p.name}</h4>
                <p className="text-sm text-[color:var(--tb-charcoal)]/70 mt-2 leading-relaxed">{p.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </PublicLayout>
  );
}
