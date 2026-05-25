import { I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { a as PublicLayout, S as Section } from "./PublicLayout-hADt0nkP.js";
import { p as project1, g as gallery1, a as gallery3, b as project2 } from "./gallery3-BRuFdBpW.js";
import { M as MapPin } from "./map-pin-B78YAUB9.js";
import { C as CircleCheck } from "./circle-check-CGjZv8pr.js";
import { c as createLucideIcon } from "./createLucideIcon-m9prL0lZ.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./router-ArWpfR6i.js";
import "./x-B3evdZqJ.js";
import "./mail-CZalpghq.js";
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
const projects = [{
  img: project1,
  gallery: [project1, gallery1, gallery3],
  title: "Summit View Garden — Phase 1",
  location: "Nanyuki, Laikipia County",
  status: "Sold Out",
  plots: 64,
  members: 64,
  plotSize: "50 × 100 ft",
  progress: 100,
  description: "Our flagship development at the foothills of Mount Kenya. Phase 1 launched with 64 fully serviced plots, complete with murram access roads, perimeter fencing and water access points.",
  infrastructure: ["Murram access roads — 100%", "Perimeter beacons & survey — 100%", "Title processing — Complete", "Borehole water — Operational"],
  timeline: [{
    date: "2022 Q1",
    event: "Land acquired and surveyed"
  }, {
    date: "2022 Q3",
    event: "Plot allocation to members"
  }, {
    date: "2023 Q2",
    event: "Infrastructure works completed"
  }, {
    date: "2023 Q4",
    event: "Individual titles issued"
  }]
}, {
  img: project2,
  gallery: [project2, gallery3, gallery1],
  title: "Summit View Garden — Phase 2",
  location: "Nanyuki, Laikipia County",
  status: "Sold Out",
  plots: 84,
  members: 84,
  plotSize: "50 × 100 ft",
  progress: 78,
  description: "Phase 2 expands on Phase 1's success with 84 additional plots adjacent to the original development, with upgraded internal road layout and dedicated community spaces.",
  infrastructure: ["Land acquisition — 100%", "Survey & beaconing — 100%", "Murram access roads — 65%", "Perimeter fencing — 80%", "Title processing — In progress"],
  timeline: [{
    date: "2024 Q1",
    event: "Land acquired"
  }, {
    date: "2024 Q3",
    event: "Survey and member allocation"
  }, {
    date: "2025 Q2",
    event: "Road works underway"
  }, {
    date: "2026 Q2",
    event: "Projected title issuance"
  }]
}];
function Projects() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "tb-gradient text-[color:var(--tb-ivory)] py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-4", children: "Land & Projects" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-6xl max-w-3xl leading-tight", children: "Where Team Bubbles members own land." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-2xl text-[color:var(--tb-ivory)]/85 text-lg", children: "Our developments in Nanyuki, Laikipia County — fully member-owned, transparently managed, and developed to last." })
    ] }) }),
    projects.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { className: idx === 0 ? "" : "border-t border-[color:var(--tb-beige)]/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-10 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.gallery[0], alt: p.title, loading: "lazy", className: "col-span-3 w-full h-80 object-cover rounded-2xl tb-shadow" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.gallery[1], alt: "", loading: "lazy", className: "w-full h-32 object-cover rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.gallery[2], alt: "", loading: "lazy", className: "w-full h-32 object-cover rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl tb-gradient text-[color:var(--tb-gold)] grid place-items-center font-display text-2xl", children: [
          "+",
          p.plots - 2
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] mb-4", children: p.status }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl text-[color:var(--tb-forest)] leading-tight mb-3", children: p.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-[color:var(--tb-charcoal)]/70 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "text-[color:var(--tb-gold)]" }),
          " ",
          p.location
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[color:var(--tb-charcoal)]/80 leading-relaxed mb-6", children: p.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mb-6", children: [["Plots", p.plots], ["Members", p.members], ["Plot Size", p.plotSize]].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-4 border border-[color:var(--tb-beige)]/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/60", children: k }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl text-[color:var(--tb-forest)] mt-1", children: v })
        ] }, k)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[color:var(--tb-forest)]", children: "Development Progress" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[color:var(--tb-gold)] font-semibold", children: [
              p.progress,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 rounded-full bg-[color:var(--tb-beige)]/50 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full tb-gradient", style: {
            width: `${p.progress}%`
          } }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-6 border border-[color:var(--tb-beige)]/60 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-lg text-[color:var(--tb-forest)] mb-3", children: "Infrastructure Updates" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: p.infrastructure.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2 text-sm text-[color:var(--tb-charcoal)]/80", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16, className: "mt-0.5 text-[color:var(--tb-gold)] shrink-0" }),
            " ",
            i
          ] }, i)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-lg text-[color:var(--tb-forest)] mb-4", children: "Timeline" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "relative border-l-2 border-[color:var(--tb-gold)]/40 ml-2 space-y-5", children: p.timeline.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "pl-5 relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[color:var(--tb-gold)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs uppercase tracking-widest text-[color:var(--tb-gold)] font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 12 }),
              " ",
              t.date
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[color:var(--tb-charcoal)]/85 mt-0.5", children: t.event })
          ] }, t.date)) })
        ] })
      ] })
    ] }) }, p.title))
  ] });
}
export {
  Projects as component
};
