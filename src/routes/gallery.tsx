import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout, Section } from "@/components/site/PublicLayout";
import { useState } from "react";
import { X } from "lucide-react";
import g1 from "@/assets/gallery1.jpg";
import g2 from "@/assets/gallery2.jpg";
import g3 from "@/assets/gallery3.jpg";
import p1 from "@/assets/project1.jpg";
import p2 from "@/assets/project2.jpg";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/gallery")({ component: Gallery });

const items = [
  { img: g1, caption: "Member site visit — Nanyuki", tag: "Site Visits" },
  { img: p1, caption: "Phase 1 aerial — completed plots", tag: "Drone" },
  { img: g2, caption: "Committee planning meeting", tag: "Meetings" },
  { img: hero, caption: "Mount Kenya horizon", tag: "Drone" },
  { img: g3, caption: "Land survey in progress", tag: "Development" },
  { img: p2, caption: "Phase 2 road infrastructure", tag: "Development" },
  { img: g1, caption: "Community gathering", tag: "Meetings" },
  { img: p1, caption: "Plot demarcation complete", tag: "Milestones" },
];

function Gallery() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <PublicLayout>
      <section className="tb-gradient text-[color:var(--tb-ivory)] py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-4">Gallery</div>
          <h1 className="font-display text-5xl md:text-6xl max-w-3xl">Moments from the field.</h1>
          <p className="mt-6 max-w-2xl text-[color:var(--tb-ivory)]/85 text-lg">
            Site visits, community meetings, drone photography and development milestones — captured as our community grows.
          </p>
        </div>
      </section>

      <Section>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {items.map((it, i) => (
            <button
              key={i}
              onClick={() => setActive(it.img)}
              className="group relative mb-5 block w-full overflow-hidden rounded-2xl tb-shadow break-inside-avoid"
            >
              <img src={it.img} alt={it.caption} loading="lazy" className="w-full h-auto group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--tb-forest)]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
              <div className="absolute bottom-0 inset-x-0 p-4 text-left text-[color:var(--tb-ivory)] opacity-0 group-hover:opacity-100 transition">
                <div className="text-[10px] tracking-[0.25em] uppercase text-[color:var(--tb-gold)]">{it.tag}</div>
                <div className="font-display text-lg">{it.caption}</div>
              </div>
            </button>
          ))}
        </div>
      </Section>

      {active && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm grid place-items-center p-4" onClick={() => setActive(null)}>
          <button className="absolute top-5 right-5 text-white p-2 rounded-full bg-white/10 hover:bg-white/20" onClick={() => setActive(null)}>
            <X />
          </button>
          <img src={active} alt="" className="max-h-[90vh] max-w-[95vw] rounded-2xl tb-shadow" />
        </div>
      )}
    </PublicLayout>
  );
}
