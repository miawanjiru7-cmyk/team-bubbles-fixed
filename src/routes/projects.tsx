import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout, Section } from "@/components/site/PublicLayout";
import { MapPin, CheckCircle2, Calendar } from "lucide-react";
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import gallery1 from "@/assets/gallery1.jpg";
import gallery3 from "@/assets/gallery3.jpg";

export const Route = createFileRoute("/projects")({ component: Projects });

const projects = [
  {
    img: project1,
    gallery: [project1, gallery1, gallery3],
    title: "Summit View Garden — Phase 1",
    location: "Nanyuki, Laikipia County",
    status: "Sold Out",
    plots: 64,
    members: 64,
    plotSize: "50 × 100 ft",
    progress: 100,
    description:
      "Our flagship development at the foothills of Mount Kenya. Phase 1 launched with 64 fully serviced plots, complete with murram access roads, perimeter fencing and water access points.",
    infrastructure: [
      "Murram access roads — 100%",
      "Perimeter beacons & survey — 100%",
      "Title processing — Complete",
      "Borehole water — Operational",
    ],
    timeline: [
      { date: "2022 Q1", event: "Land acquired and surveyed" },
      { date: "2022 Q3", event: "Plot allocation to members" },
      { date: "2023 Q2", event: "Infrastructure works completed" },
      { date: "2023 Q4", event: "Individual titles issued" },
    ],
  },
  {
    img: project2,
    gallery: [project2, gallery3, gallery1],
    title: "Summit View Garden — Phase 2",
    location: "Nanyuki, Laikipia County",
    status: "Sold Out",
    plots: 84,
    members: 84,
    plotSize: "50 × 100 ft",
    progress: 78,
    description:
      "Phase 2 expands on Phase 1's success with 84 additional plots adjacent to the original development, with upgraded internal road layout and dedicated community spaces.",
    infrastructure: [
      "Land acquisition — 100%",
      "Survey & beaconing — 100%",
      "Murram access roads — 65%",
      "Perimeter fencing — 80%",
      "Title processing — In progress",
    ],
    timeline: [
      { date: "2024 Q1", event: "Land acquired" },
      { date: "2024 Q3", event: "Survey and member allocation" },
      { date: "2025 Q2", event: "Road works underway" },
      { date: "2026 Q2", event: "Projected title issuance" },
    ],
  },
];

function Projects() {
  return (
    <PublicLayout>
      <section className="tb-gradient text-[color:var(--tb-ivory)] py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-4">Land & Projects</div>
          <h1 className="font-display text-5xl md:text-6xl max-w-3xl leading-tight">
            Where Team Bubbles members own land.
          </h1>
          <p className="mt-6 max-w-2xl text-[color:var(--tb-ivory)]/85 text-lg">
            Our developments in Nanyuki, Laikipia County — fully member-owned, transparently managed, and developed to last.
          </p>
        </div>
      </section>

      {projects.map((p, idx) => (
        <Section key={p.title} className={idx === 0 ? "" : "border-t border-[color:var(--tb-beige)]/60"}>
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="grid grid-cols-3 gap-3">
                <img src={p.gallery[0]} alt={p.title} loading="lazy" className="col-span-3 w-full h-80 object-cover rounded-2xl tb-shadow" />
                <img src={p.gallery[1]} alt="" loading="lazy" className="w-full h-32 object-cover rounded-xl" />
                <img src={p.gallery[2]} alt="" loading="lazy" className="w-full h-32 object-cover rounded-xl" />
                <div className="rounded-xl tb-gradient text-[color:var(--tb-gold)] grid place-items-center font-display text-2xl">
                  +{p.plots - 2}
                </div>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] mb-4">
                {p.status}
              </div>
              <h2 className="font-display text-4xl text-[color:var(--tb-forest)] leading-tight mb-3">{p.title}</h2>
              <div className="flex items-center gap-2 text-sm text-[color:var(--tb-charcoal)]/70 mb-5">
                <MapPin size={16} className="text-[color:var(--tb-gold)]" /> {p.location}
              </div>
              <p className="text-[color:var(--tb-charcoal)]/80 leading-relaxed mb-6">{p.description}</p>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  ["Plots", p.plots],
                  ["Members", p.members],
                  ["Plot Size", p.plotSize],
                ].map(([k, v]) => (
                  <div key={k} className="bg-white rounded-xl p-4 border border-[color:var(--tb-beige)]/60">
                    <div className="text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/60">{k}</div>
                    <div className="font-display text-2xl text-[color:var(--tb-forest)] mt-1">{v}</div>
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold text-[color:var(--tb-forest)]">Development Progress</span>
                  <span className="text-[color:var(--tb-gold)] font-semibold">{p.progress}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-[color:var(--tb-beige)]/50 overflow-hidden">
                  <div className="h-full tb-gradient" style={{ width: `${p.progress}%` }} />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[color:var(--tb-beige)]/60 mb-6">
                <h4 className="font-display text-lg text-[color:var(--tb-forest)] mb-3">Infrastructure Updates</h4>
                <ul className="space-y-2">
                  {p.infrastructure.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[color:var(--tb-charcoal)]/80">
                      <CheckCircle2 size={16} className="mt-0.5 text-[color:var(--tb-gold)] shrink-0" /> {i}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-lg text-[color:var(--tb-forest)] mb-4">Timeline</h4>
                <ol className="relative border-l-2 border-[color:var(--tb-gold)]/40 ml-2 space-y-5">
                  {p.timeline.map((t) => (
                    <li key={t.date} className="pl-5 relative">
                      <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[color:var(--tb-gold)]" />
                      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[color:var(--tb-gold)] font-semibold">
                        <Calendar size={12} /> {t.date}
                      </div>
                      <div className="text-[color:var(--tb-charcoal)]/85 mt-0.5">{t.event}</div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Section>
      ))}
    </PublicLayout>
  );
}
