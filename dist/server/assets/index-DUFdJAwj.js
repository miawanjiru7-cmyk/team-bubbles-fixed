import { Q as reactExports, I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { L as Link } from "./router-ArWpfR6i.js";
import { a as PublicLayout, S as Section } from "./PublicLayout-hADt0nkP.js";
import { h as hero } from "./hero-BYdkaXLP.js";
import { p as project1, b as project2, g as gallery1, a as gallery3 } from "./gallery3-BRuFdBpW.js";
import { g as gallery2 } from "./gallery2-CYr47ymK.js";
import { A as ArrowRight } from "./arrow-right-YuIIkB12.js";
import { U as Users } from "./users-Cea25KNy.js";
import { M as MapPin } from "./map-pin-B78YAUB9.js";
import { L as Layers } from "./layers-d3kPnouG.js";
import { c as createLucideIcon } from "./createLucideIcon-m9prL0lZ.js";
import { S as ShieldCheck, a as Sprout, H as HandHeart } from "./sprout-6f5M3mJt.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./x-B3evdZqJ.js";
import "./mail-CZalpghq.js";
const __iconNode$1 = [
  ["path", { d: "m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9", key: "1hayfq" }],
  ["path", { d: "m18 15 4-4", key: "16gjal" }],
  [
    "path",
    {
      d: "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",
      key: "15ts47"
    }
  ]
];
const Hammer = createLucideIcon("hammer", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "rib7q0"
    }
  ],
  [
    "path",
    {
      d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "1ymkrd"
    }
  ]
];
const Quote = createLucideIcon("quote", __iconNode);
function StatCard({
  value,
  suffix = "",
  label,
  icon
}) {
  const [n, setN] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const duration = 1400;
          const start = performance.now();
          const tick = (t) => {
            const p = Math.min(1, (t - start) / duration);
            setN(Math.floor(value * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref,
      className: "glass rounded-2xl p-6 tb-shadow border border-[color:var(--tb-beige)]/60 hover:-translate-y-1 transition-transform",
      children: [
        icon && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[color:var(--tb-gold)] mb-3", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-4xl md:text-5xl text-[color:var(--tb-forest)] font-semibold", children: [
          n.toLocaleString(),
          suffix
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-sm uppercase tracking-widest text-[color:var(--tb-charcoal)]/70", children: label })
      ]
    }
  );
}
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative -mt-20 min-h-[100svh] flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: hero, alt: "Aerial view of Team Bubbles land in Nanyuki, Kenya", width: 1920, height: 1080, className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[color:var(--tb-forest)]/85 via-[color:var(--tb-forest)]/55 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[color:var(--tb-forest)]/70 via-transparent to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-7xl mx-auto px-5 lg:px-8 pt-32 pb-20 text-[color:var(--tb-ivory)] w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-[color:var(--tb-gold)] text-xs tracking-[0.25em] uppercase mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-[color:var(--tb-gold)] animate-pulse" }),
          "Nairobi · Nanyuki · Est. Community"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl md:text-7xl leading-[1.05] font-semibold mb-6", children: [
          "Building a Stronger Community Through",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[color:var(--tb-gold)] italic", children: "Collective Land Ownership" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg md:text-xl text-[color:var(--tb-ivory)]/85 max-w-2xl leading-relaxed mb-10", children: "Team Bubbles is a trusted land-owning community focused on transparency, shared growth and sustainable development — one acre, one member, one promise at a time." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/membership", className: "group px-7 py-4 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold shadow-xl hover:-translate-y-0.5 transition flex items-center gap-2", children: [
            "Become a Member ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18, className: "group-hover:translate-x-1 transition" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/projects", className: "px-7 py-4 rounded-full glass-dark text-[color:var(--tb-ivory)] font-medium hover:bg-white/10 transition", children: "View Projects" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "px-7 py-4 rounded-full border border-[color:var(--tb-gold)]/60 text-[color:var(--tb-gold)] font-medium hover:bg-[color:var(--tb-gold)]/10 transition", children: "Member Login" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { className: "-mt-24 relative z-10 !py-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { value: 248, label: "Total Members", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 22 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { value: 120, suffix: "+", label: "Acres Owned", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 22 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { value: 2, label: "Projects Completed", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { size: 22 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { value: 3, label: "Active Developments", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Hammer, { size: 22 }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { eyebrow: "About Team Bubbles", title: "A community built on trust, not transactions", subtitle: "We are members, not customers. Together we pool resources, acquire well-vetted land and build it into long-term legacy assets — guided by transparency, accountability and shared stewardship.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid lg:grid-cols-3 gap-6", children: [{
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 26 }),
      title: "Transparency First",
      body: "Every shilling tracked. Every decision documented. Real-time member visibility into all contributions and developments."
    }, {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, { size: 26 }),
      title: "Sustainable Growth",
      body: "We invest in land with long-term value and develop infrastructure that compounds for generations."
    }, {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HandHeart, { size: 26 }),
      title: "Community Centered",
      body: "Members co-own, co-govern and co-build. No silent investors — only active participants."
    }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group bg-white rounded-2xl p-8 tb-shadow border border-[color:var(--tb-beige)]/50 hover:-translate-y-1 transition-all", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl tb-gradient text-[color:var(--tb-gold)] grid place-items-center mb-5 group-hover:scale-105 transition", children: c.icon }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-[color:var(--tb-forest)] mb-2", children: c.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[color:var(--tb-charcoal)]/75 leading-relaxed", children: c.body })
    ] }, c.title)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { eyebrow: "Featured Projects", title: "Where our land lives", subtitle: "Our developments in Nanyuki, at the foothills of Mount Kenya — fully member-owned and developed.", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-6", children: [{
        img: project1,
        title: "Summit View Garden — Phase 1",
        location: "Nanyuki, Laikipia",
        status: "Sold Out",
        progress: 100
      }, {
        img: project2,
        title: "Summit View Garden — Phase 2",
        location: "Nanyuki, Laikipia",
        status: "Sold Out",
        progress: 78
      }].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "group relative rounded-3xl overflow-hidden tb-shadow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.img, alt: p.title, loading: "lazy", width: 1280, height: 800, className: "w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[color:var(--tb-forest)]/90 via-[color:var(--tb-forest)]/30 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)]", children: p.status }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 inset-x-0 p-7 text-[color:var(--tb-ivory)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs uppercase tracking-widest text-[color:var(--tb-gold)] mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 12 }),
            " ",
            p.location
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl mb-3", children: p.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-white/20 overflow-hidden mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-[color:var(--tb-gold)] rounded-full", style: {
            width: `${p.progress}%`
          } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-[color:var(--tb-ivory)]/80", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Development progress" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              p.progress,
              "%"
            ] })
          ] })
        ] })
      ] }, p.title)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/projects", className: "inline-flex items-center gap-2 text-[color:var(--tb-forest)] font-semibold hover:text-[color:var(--tb-gold)] transition", children: [
        "Explore all projects ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { className: "!py-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-6 mb-20", children: [{
      eyebrow: "Our Vision",
      title: "Generational wealth through shared land.",
      body: "To become Kenya's most trusted community-led land ownership group — a model for how unity, discipline and transparency build enduring value."
    }, {
      eyebrow: "Our Mission",
      title: "Acquire well. Develop responsibly. Account fully.",
      body: "We pool small, consistent contributions to acquire premium land, develop it sustainably and account transparently to every member, every month."
    }].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-3xl p-10 tb-shadow border border-[color:var(--tb-beige)]/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] font-semibold mb-3", children: v.eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl text-[color:var(--tb-forest)] mb-4", children: v.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[color:var(--tb-charcoal)]/75 leading-relaxed", children: v.body })
    ] }, v.title)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { eyebrow: "Member Voices", title: "What our community says", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: [{
      name: "Wanjiru K.",
      role: "Member since 2022",
      quote: "For the first time I feel like a true co-owner. Every report adds up. Every meeting matters."
    }, {
      name: "Otieno M.",
      role: "Phase 1 plot holder",
      quote: "The transparency is unmatched. I can track every contribution and every infrastructure update."
    }, {
      name: "Aisha N.",
      role: "Committee Member",
      quote: "Team Bubbles is more than land — it's a movement built on discipline and trust."
    }].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-8 tb-shadow border border-[color:var(--tb-beige)]/50 relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { className: "absolute top-6 right-6 text-[color:var(--tb-gold)]/30", size: 40 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[color:var(--tb-charcoal)]/85 italic leading-relaxed mb-6", children: [
        '"',
        t.quote,
        '"'
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-4 border-t border-[color:var(--tb-beige)]/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full tb-gradient text-[color:var(--tb-gold)] grid place-items-center font-semibold", children: t.name.split(" ").map((s) => s[0]).join("") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-[color:var(--tb-forest)]", children: t.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-[color:var(--tb-charcoal)]/60", children: t.role })
        ] })
      ] })
    ] }, t.name)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { eyebrow: "From the Field", title: "Community in motion", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4", children: [gallery1, gallery2, gallery3].map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `overflow-hidden rounded-2xl tb-shadow group ${i === 0 ? "row-span-2 md:row-span-1" : ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: g, alt: "Team Bubbles community", loading: "lazy", className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" }) }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/gallery", className: "inline-flex items-center gap-2 text-[color:var(--tb-forest)] font-semibold hover:text-[color:var(--tb-gold)] transition", children: [
        "View full gallery ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { className: "!py-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-3xl tb-gradient overflow-hidden p-10 md:p-16 text-[color:var(--tb-ivory)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[color:var(--tb-gold)]/20 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative grid md:grid-cols-[2fr,1fr] gap-10 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] font-semibold mb-3", children: "Latest Announcement" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl md:text-4xl mb-4", children: "Q4 General Meeting · Nairobi · Saturday 14 Dec" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[color:var(--tb-ivory)]/85 leading-relaxed max-w-xl", children: "Quarterly financial review, Phase 2 infrastructure update, and committee elections. All members in good standing are encouraged to attend." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex md:justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "px-7 py-4 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold shadow-xl hover:-translate-y-0.5 transition", children: "RSVP / Contact" }) })
      ] })
    ] }) })
  ] });
}
export {
  Home as component
};
