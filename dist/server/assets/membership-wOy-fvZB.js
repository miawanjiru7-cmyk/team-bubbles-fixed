import { Q as reactExports, I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { L as Link } from "./router-ArWpfR6i.js";
import { a as PublicLayout, S as Section } from "./PublicLayout-hADt0nkP.js";
import { c as createLucideIcon } from "./createLucideIcon-m9prL0lZ.js";
import { D as Download } from "./download-D2R51n_7.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./x-B3evdZqJ.js";
import "./map-pin-B78YAUB9.js";
import "./mail-CZalpghq.js";
const __iconNode$1 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$1);
const __iconNode = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode);
const benefits = ["Co-ownership of premium, well-vetted land assets", "Voting rights at General Meetings", "Transparent monthly financial statements", "Access to the Members Portal & document vault", "Priority allocation in new developments", "Community welfare and support network"];
const steps = [{
  n: 1,
  title: "Apply",
  body: "Submit your membership application form with valid ID."
}, {
  n: 2,
  title: "Onboard",
  body: "Pay the one-time joining fee and review the constitution."
}, {
  n: 3,
  title: "Contribute",
  body: "Start monthly contributions of KSh 2,000."
}, {
  n: 4,
  title: "Participate",
  body: "Attend meetings, vote on decisions and join site visits."
}];
const faqs = [{
  q: "How much is the monthly contribution?",
  a: "Each member contributes KSh 2,000 every month, payable by the 5th of each month."
}, {
  q: "Is there a joining fee?",
  a: "Yes — a one-time registration fee covers onboarding, member documentation and welfare contribution. Current fee is shared during onboarding."
}, {
  q: "What happens if I miss a contribution?",
  a: "Arrears are tracked transparently on your dashboard. Members in arrears for over 3 months may lose voting rights until cleared, per the constitution."
}, {
  q: "Can I exit the group?",
  a: "Yes. Exit terms are defined in the constitution and require a written notice. Refundable contributions are processed per the exit schedule."
}, {
  q: "How is the money safeguarded?",
  a: "Funds are held in a dedicated group bank account with multi-signatory access (Chairperson, Secretary, Treasurer) and reconciled monthly."
}];
function Membership() {
  const [open, setOpen] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PublicLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "tb-gradient text-[color:var(--tb-ivory)] py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-4", children: "Membership" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-6xl max-w-3xl leading-tight", children: "Become part of a community that builds with discipline." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-2xl text-[color:var(--tb-ivory)]/85 text-lg", children: "Membership in Team Bubbles is a long-term commitment to shared growth — small, consistent contributions that compound into real land ownership." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { eyebrow: "What You Get", title: "Member benefits", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-4", children: benefits.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-xl p-5 border border-[color:var(--tb-beige)]/60 flex items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-[color:var(--tb-gold)]/20 text-[color:var(--tb-forest)] grid place-items-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 16 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[color:var(--tb-charcoal)]/85", children: b })
    ] }, b)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { eyebrow: "Contribution", title: "Simple. Predictable. Transparent.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-1 rounded-3xl tb-gradient text-[color:var(--tb-ivory)] p-8 tb-shadow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-[color:var(--tb-gold)]", children: "Monthly Contribution" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 font-display text-5xl", children: "KSh 2,000" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-[color:var(--tb-ivory)]/80 mt-2", children: "per member · due by the 5th" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 pt-6 border-t border-[color:var(--tb-gold)]/30 text-sm leading-relaxed", children: "Contributions fund land acquisition, infrastructure development and community welfare. Every shilling is accounted for on your dashboard." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-2 grid sm:grid-cols-2 gap-4", children: steps.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-6 border border-[color:var(--tb-beige)]/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] grid place-items-center font-display text-xl font-semibold mb-3", children: s.n }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-xl text-[color:var(--tb-forest)]", children: s.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[color:var(--tb-charcoal)]/75 mt-1", children: s.body })
      ] }, s.n)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { eyebrow: "Eligibility", title: "Who can join", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-8 border border-[color:var(--tb-beige)]/60 tb-shadow grid md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 text-[color:var(--tb-charcoal)]/85", children: ["Kenyan citizen or resident, 18 years or older", "Valid national ID or passport", "Commitment to monthly contributions", "Endorsement by an existing member (where applicable)", "Agreement to abide by the constitution"].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 18, className: "mt-0.5 text-[color:var(--tb-gold)]" }),
        " ",
        r
      ] }, r)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[color:var(--tb-beige)]/30 rounded-2xl p-6 border border-[color:var(--tb-beige)]/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-xl text-[color:var(--tb-forest)] mb-3", children: "Downloadable Forms" }),
        ["Membership Application Form", "Standing Order Mandate", "Constitution (2024)"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#", className: "flex items-center justify-between py-3 border-b border-[color:var(--tb-beige)]/60 last:border-0 hover:text-[color:var(--tb-gold)] transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: f }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 16 })
        ] }, f))
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { eyebrow: "FAQs", title: "Frequently asked questions", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl space-y-3", children: faqs.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpen(open === i ? null : i), className: "w-full flex items-center justify-between p-5 text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[color:var(--tb-forest)]", children: f.q }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 20, className: `text-[color:var(--tb-gold)] transition-transform ${open === i ? "rotate-180" : ""}` })
        ] }),
        open === i && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-5 text-[color:var(--tb-charcoal)]/80 leading-relaxed", children: f.a })
      ] }, f.q)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "px-6 py-3 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold hover:-translate-y-0.5 transition shadow", children: "Apply to Join" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "px-6 py-3 rounded-full border border-[color:var(--tb-forest)] text-[color:var(--tb-forest)] font-semibold hover:bg-[color:var(--tb-forest)]/5 transition", children: "Member Login" })
      ] })
    ] })
  ] });
}
export {
  Membership as component
};
