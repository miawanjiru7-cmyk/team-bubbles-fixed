import { Q as reactExports, I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { a as PublicLayout, S as Section, P as Phone } from "./PublicLayout-hADt0nkP.js";
import { M as MapPin } from "./map-pin-B78YAUB9.js";
import { M as Mail } from "./mail-CZalpghq.js";
import { C as Clock } from "./clock-tEKoPV-_.js";
import { c as createLucideIcon } from "./createLucideIcon-m9prL0lZ.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./router-ArWpfR6i.js";
import "./x-B3evdZqJ.js";
const __iconNode$3 = [
  [
    "path",
    { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", key: "1jg4f8" }
  ]
];
const Facebook = createLucideIcon("facebook", __iconNode$3);
const __iconNode$2 = [
  ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }],
  ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }],
  ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }]
];
const Instagram = createLucideIcon("instagram", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
      key: "1sd12s"
    }
  ]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
      key: "pff0z6"
    }
  ]
];
const Twitter = createLucideIcon("twitter", __iconNode);
function Contact() {
  const [sent, setSent] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "tb-gradient text-[color:var(--tb-ivory)] py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-4", children: "Contact" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-6xl max-w-3xl", children: "Talk to the Team Bubbles community." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-2xl text-[color:var(--tb-ivory)]/85 text-lg", children: "Questions about membership, projects or partnerships? We respond within 24 hours on business days." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-[1.2fr,1fr] gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
          e.preventDefault();
          setSent(true);
        }, className: "bg-white rounded-3xl p-8 md:p-10 tb-shadow border border-[color:var(--tb-beige)]/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl text-[color:var(--tb-forest)] mb-2", children: "Send us a message" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[color:var(--tb-charcoal)]/70 mb-6", children: "All fields marked * are required." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Full Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email *", type: "email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Subject *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70 mb-1.5", children: "Message *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 5, className: "w-full px-4 py-3 rounded-xl bg-[color:var(--tb-beige)]/20 border border-[color:var(--tb-beige)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mt-6 px-7 py-3.5 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold shadow hover:-translate-y-0.5 transition", children: sent ? "Message sent ✓" : "Send Message" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          [{
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, {}),
            t: "Office",
            v: "Westlands, Nairobi · Kenya"
          }, {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, {}),
            t: "Phone",
            v: "+254 700 000 000 / +254 720 000 000"
          }, {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, {}),
            t: "Email",
            v: "info@teambubbles.co.ke"
          }, {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, {}),
            t: "Office Hours",
            v: "Mon – Fri · 9:00 – 17:00 EAT"
          }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-5 border border-[color:var(--tb-beige)]/60 flex items-start gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl tb-gradient text-[color:var(--tb-gold)] grid place-items-center shrink-0", children: c.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-[color:var(--tb-gold)] font-semibold", children: c.t }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[color:var(--tb-charcoal)] mt-0.5", children: c.v })
            ] })
          ] }, c.t)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://wa.me/254700000000", target: "_blank", rel: "noreferrer", className: "flex items-center gap-3 p-5 rounded-2xl bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold hover:-translate-y-0.5 transition shadow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, {}),
            " Chat with us on WhatsApp"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 pt-2", children: [Facebook, Instagram, Twitter].map((Icon, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "w-11 h-11 rounded-full border border-[color:var(--tb-beige)] grid place-items-center text-[color:var(--tb-forest)] hover:bg-[color:var(--tb-forest)] hover:text-[color:var(--tb-gold)] transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18 }) }, i)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 rounded-3xl overflow-hidden tb-shadow border border-[color:var(--tb-beige)]/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "Team Bubbles office", src: "https://www.openstreetmap.org/export/embed.html?bbox=36.7800%2C-1.2700%2C36.8200%2C-1.2500&layer=mapnik", className: "w-full h-[400px] border-0", loading: "lazy" }) })
    ] })
  ] });
}
function Field({
  label,
  type = "text"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70 mb-1.5", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, className: "w-full px-4 py-3 rounded-xl bg-[color:var(--tb-beige)]/20 border border-[color:var(--tb-beige)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40" })
  ] });
}
export {
  Contact as component
};
