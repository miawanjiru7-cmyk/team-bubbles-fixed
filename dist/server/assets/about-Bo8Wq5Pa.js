import { I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { a as PublicLayout, S as Section } from "./PublicLayout-hADt0nkP.js";
import { S as ShieldCheck, a as Sprout, H as HandHeart } from "./sprout-6f5M3mJt.js";
import { U as Users } from "./users-Cea25KNy.js";
import { c as createLucideIcon } from "./createLucideIcon-m9prL0lZ.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./router-ArWpfR6i.js";
import "./x-B3evdZqJ.js";
import "./map-pin-B78YAUB9.js";
import "./mail-CZalpghq.js";
const __iconNode = [
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "m19 8 3 8a5 5 0 0 1-6 0zV7", key: "zcdpyk" }],
  ["path", { d: "M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1", key: "1yorad" }],
  ["path", { d: "m5 8 3 8a5 5 0 0 1-6 0zV7", key: "eua70x" }],
  ["path", { d: "M7 21h10", key: "1b0cd5" }]
];
const Scale = createLucideIcon("scale", __iconNode);
const values = [{
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, {}),
  title: "Transparency",
  body: "Open books, open meetings, open decisions."
}, {
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, {}),
  title: "Unity",
  body: "We move together, decide together, win together."
}, {
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, {}),
  title: "Accountability",
  body: "Every role has clear duties and reporting lines."
}, {
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, {}),
  title: "Sustainability",
  body: "We build for the next generation, not the next quarter."
}, {
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HandHeart, {}),
  title: "Shared Growth",
  body: "Every member rises with the community."
}];
const leadership = [{
  name: "James Mwangi",
  role: "Chairperson",
  bio: "12+ years guiding community investment groups in Kenya."
}, {
  name: "Grace Achieng",
  role: "Secretary",
  bio: "Custodian of records, minutes and member communications."
}, {
  name: "Daniel Kiprop",
  role: "Treasurer",
  bio: "Certified accountant overseeing finances and contributions."
}, {
  name: "Faith Wambui",
  role: "Committee Member",
  bio: "Lead on land acquisition, due diligence and titling."
}, {
  name: "Samuel Odhiambo",
  role: "Committee Member",
  bio: "Heads development, infrastructure and contractor liaison."
}, {
  name: "Mercy Njeri",
  role: "Committee Member",
  bio: "Welfare, community engagement and member onboarding."
}];
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "tb-gradient text-[color:var(--tb-ivory)] py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-4", children: "Our Story" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-6xl max-w-3xl leading-tight", children: "A community founded on land, discipline and shared promise." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-2xl text-[color:var(--tb-ivory)]/85 text-lg leading-relaxed", children: "Team Bubbles began as a small circle of friends in Nairobi committed to one simple idea: pool consistent contributions, buy good land and develop it transparently. Today we are a structured community with formal governance, multiple developments and a growing family of members." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { eyebrow: "Mission", title: "Why we exist", subtitle: "To make trustworthy collective land ownership accessible to ordinary Kenyans — through disciplined savings, clear governance and long-term thinking.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-8 tb-shadow border border-[color:var(--tb-beige)]/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-[color:var(--tb-forest)] mb-3", children: "Long-term Vision" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[color:var(--tb-charcoal)]/75 leading-relaxed", children: "To become Kenya's most trusted community-led land ownership organization, with developments across multiple counties and a model that other communities can replicate." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-8 tb-shadow border border-[color:var(--tb-beige)]/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-[color:var(--tb-forest)] mb-3", children: "Governance Structure" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[color:var(--tb-charcoal)]/75 leading-relaxed", children: "Members elect a Chairperson, Secretary and Treasurer, supported by a Committee with portfolios for land, development and welfare. Quarterly General Meetings ratify all major decisions." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { eyebrow: "Our Values", title: "The principles we refuse to compromise on", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-5 gap-5", children: values.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-6 tb-shadow border border-[color:var(--tb-beige)]/50 hover:-translate-y-1 transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl tb-gradient text-[color:var(--tb-gold)] grid place-items-center mb-4", children: v.icon }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-xl text-[color:var(--tb-forest)]", children: v.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-[color:var(--tb-charcoal)]/70 leading-relaxed", children: v.body })
    ] }, v.title)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { eyebrow: "Leadership", title: "The people accountable to you", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: leadership.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group bg-white rounded-2xl overflow-hidden tb-shadow border border-[color:var(--tb-beige)]/50 hover:-translate-y-1 transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] tb-gradient grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-28 h-28 rounded-full bg-[color:var(--tb-gold)]/20 ring-2 ring-[color:var(--tb-gold)] grid place-items-center font-display text-4xl text-[color:var(--tb-gold)]", children: p.name.split(" ").map((s) => s[0]).join("") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.25em] uppercase text-[color:var(--tb-gold)] font-semibold", children: p.role }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-2xl text-[color:var(--tb-forest)] mt-1", children: p.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[color:var(--tb-charcoal)]/70 mt-2 leading-relaxed", children: p.bio })
      ] })
    ] }, p.name)) }) })
  ] });
}
export {
  About as component
};
