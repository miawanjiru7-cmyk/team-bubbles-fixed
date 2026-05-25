import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicLayout, Section } from "@/components/site/PublicLayout";
import { StatCard } from "@/components/site/StatCard";
import { ArrowRight, Users, MapPin, Layers, Hammer, ShieldCheck, Sprout, HandHeart, Quote } from "lucide-react";
import hero from "@/assets/hero.jpg";
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import gallery1 from "@/assets/gallery1.jpg";
import gallery2 from "@/assets/gallery2.jpg";
import gallery3 from "@/assets/gallery3.jpg";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <PublicLayout>
      {/* HERO */}
      <section className="relative -mt-20 min-h-[100svh] flex items-center">
        <img
          src={hero}
          alt="Aerial view of Team Bubbles land in Nanyuki, Kenya"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--tb-forest)]/85 via-[color:var(--tb-forest)]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--tb-forest)]/70 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-32 pb-20 text-[color:var(--tb-ivory)] w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-[color:var(--tb-gold)] text-xs tracking-[0.25em] uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-[color:var(--tb-gold)] animate-pulse" />
              Nairobi · Nanyuki · Est. Community
            </div>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05] font-semibold mb-6">
              Building a Stronger Community Through{" "}
              <span className="text-[color:var(--tb-gold)] italic">Collective Land Ownership</span>
            </h1>
            <p className="text-lg md:text-xl text-[color:var(--tb-ivory)]/85 max-w-2xl leading-relaxed mb-10">
              Team Bubbles is a trusted land-owning community focused on transparency, shared growth and sustainable development —
              one acre, one member, one promise at a time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/membership"
                className="group px-7 py-4 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold shadow-xl hover:-translate-y-0.5 transition flex items-center gap-2"
              >
                Become a Member <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
              </Link>
              <Link
                to="/projects"
                className="px-7 py-4 rounded-full glass-dark text-[color:var(--tb-ivory)] font-medium hover:bg-white/10 transition"
              >
                View Projects
              </Link>
              <Link
                to="/login"
                className="px-7 py-4 rounded-full border border-[color:var(--tb-gold)]/60 text-[color:var(--tb-gold)] font-medium hover:bg-[color:var(--tb-gold)]/10 transition"
              >
                Member Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <Section className="-mt-24 relative z-10 !py-0">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <StatCard value={248} label="Total Members" icon={<Users size={22} />} />
          <StatCard value={120} suffix="+" label="Acres Owned" icon={<MapPin size={22} />} />
          <StatCard value={2} label="Projects Completed" icon={<Layers size={22} />} />
          <StatCard value={3} label="Active Developments" icon={<Hammer size={22} />} />
        </div>
      </Section>

      {/* About */}
      <Section eyebrow="About Team Bubbles" title="A community built on trust, not transactions" subtitle="We are members, not customers. Together we pool resources, acquire well-vetted land and build it into long-term legacy assets — guided by transparency, accountability and shared stewardship.">
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            { icon: <ShieldCheck size={26} />, title: "Transparency First", body: "Every shilling tracked. Every decision documented. Real-time member visibility into all contributions and developments." },
            { icon: <Sprout size={26} />, title: "Sustainable Growth", body: "We invest in land with long-term value and develop infrastructure that compounds for generations." },
            { icon: <HandHeart size={26} />, title: "Community Centered", body: "Members co-own, co-govern and co-build. No silent investors — only active participants." },
          ].map((c) => (
            <div key={c.title} className="group bg-white rounded-2xl p-8 tb-shadow border border-[color:var(--tb-beige)]/50 hover:-translate-y-1 transition-all">
              <div className="w-14 h-14 rounded-2xl tb-gradient text-[color:var(--tb-gold)] grid place-items-center mb-5 group-hover:scale-105 transition">
                {c.icon}
              </div>
              <h3 className="font-display text-2xl text-[color:var(--tb-forest)] mb-2">{c.title}</h3>
              <p className="text-[color:var(--tb-charcoal)]/75 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Featured Projects */}
      <Section eyebrow="Featured Projects" title="Where our land lives" subtitle="Our developments in Nanyuki, at the foothills of Mount Kenya — fully member-owned and developed.">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { img: project1, title: "Summit View Garden — Phase 1", location: "Nanyuki, Laikipia", status: "Sold Out", progress: 100 },
            { img: project2, title: "Summit View Garden — Phase 2", location: "Nanyuki, Laikipia", status: "Sold Out", progress: 78 },
          ].map((p) => (
            <article key={p.title} className="group relative rounded-3xl overflow-hidden tb-shadow">
              <img src={p.img} alt={p.title} loading="lazy" width={1280} height={800} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--tb-forest)]/90 via-[color:var(--tb-forest)]/30 to-transparent" />
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)]">
                {p.status}
              </div>
              <div className="absolute bottom-0 inset-x-0 p-7 text-[color:var(--tb-ivory)]">
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[color:var(--tb-gold)] mb-2">
                  <MapPin size={12} /> {p.location}
                </div>
                <h3 className="font-display text-3xl mb-3">{p.title}</h3>
                <div className="h-1.5 rounded-full bg-white/20 overflow-hidden mb-2">
                  <div className="h-full bg-[color:var(--tb-gold)] rounded-full" style={{ width: `${p.progress}%` }} />
                </div>
                <div className="flex justify-between text-xs text-[color:var(--tb-ivory)]/80">
                  <span>Development progress</span>
                  <span>{p.progress}%</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/projects" className="inline-flex items-center gap-2 text-[color:var(--tb-forest)] font-semibold hover:text-[color:var(--tb-gold)] transition">
            Explore all projects <ArrowRight size={18} />
          </Link>
        </div>
      </Section>

      {/* Vision & Mission */}
      <Section className="!py-0">
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {[
            { eyebrow: "Our Vision", title: "Generational wealth through shared land.", body: "To become Kenya's most trusted community-led land ownership group — a model for how unity, discipline and transparency build enduring value." },
            { eyebrow: "Our Mission", title: "Acquire well. Develop responsibly. Account fully.", body: "We pool small, consistent contributions to acquire premium land, develop it sustainably and account transparently to every member, every month." },
          ].map((v) => (
            <div key={v.title} className="bg-white rounded-3xl p-10 tb-shadow border border-[color:var(--tb-beige)]/50">
              <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] font-semibold mb-3">{v.eyebrow}</div>
              <h3 className="font-display text-3xl text-[color:var(--tb-forest)] mb-4">{v.title}</h3>
              <p className="text-[color:var(--tb-charcoal)]/75 leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section eyebrow="Member Voices" title="What our community says">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Wanjiru K.", role: "Member since 2022", quote: "For the first time I feel like a true co-owner. Every report adds up. Every meeting matters." },
            { name: "Otieno M.", role: "Phase 1 plot holder", quote: "The transparency is unmatched. I can track every contribution and every infrastructure update." },
            { name: "Aisha N.", role: "Committee Member", quote: "Team Bubbles is more than land — it's a movement built on discipline and trust." },
          ].map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-8 tb-shadow border border-[color:var(--tb-beige)]/50 relative">
              <Quote className="absolute top-6 right-6 text-[color:var(--tb-gold)]/30" size={40} />
              <p className="text-[color:var(--tb-charcoal)]/85 italic leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-[color:var(--tb-beige)]/60">
                <div className="w-11 h-11 rounded-full tb-gradient text-[color:var(--tb-gold)] grid place-items-center font-semibold">
                  {t.name.split(" ").map(s => s[0]).join("")}
                </div>
                <div>
                  <div className="font-semibold text-[color:var(--tb-forest)]">{t.name}</div>
                  <div className="text-xs text-[color:var(--tb-charcoal)]/60">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Gallery preview */}
      <Section eyebrow="From the Field" title="Community in motion">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[gallery1, gallery2, gallery3].map((g, i) => (
            <div key={i} className={`overflow-hidden rounded-2xl tb-shadow group ${i === 0 ? "row-span-2 md:row-span-1" : ""}`}>
              <img src={g} alt="Team Bubbles community" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/gallery" className="inline-flex items-center gap-2 text-[color:var(--tb-forest)] font-semibold hover:text-[color:var(--tb-gold)] transition">
            View full gallery <ArrowRight size={18} />
          </Link>
        </div>
      </Section>

      {/* Announcements / CTA */}
      <Section className="!py-0">
        <div className="relative rounded-3xl tb-gradient overflow-hidden p-10 md:p-16 text-[color:var(--tb-ivory)]">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[color:var(--tb-gold)]/20 blur-3xl" />
          <div className="relative grid md:grid-cols-[2fr,1fr] gap-10 items-center">
            <div>
              <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] font-semibold mb-3">Latest Announcement</div>
              <h3 className="font-display text-3xl md:text-4xl mb-4">Q4 General Meeting · Nairobi · Saturday 14 Dec</h3>
              <p className="text-[color:var(--tb-ivory)]/85 leading-relaxed max-w-xl">
                Quarterly financial review, Phase 2 infrastructure update, and committee elections. All members in good standing are encouraged to attend.
              </p>
            </div>
            <div className="flex md:justify-end">
              <Link to="/contact" className="px-7 py-4 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold shadow-xl hover:-translate-y-0.5 transition">
                RSVP / Contact
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </PublicLayout>
  );
}
