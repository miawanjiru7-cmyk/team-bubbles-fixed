import { Q as reactExports, I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { u as useNavigate, L as Link } from "./router-ArWpfR6i.js";
import { h as hero } from "./hero-BYdkaXLP.js";
import { M as Mail } from "./mail-CZalpghq.js";
import { c as createLucideIcon } from "./createLucideIcon-m9prL0lZ.js";
import { A as ArrowRight } from "./arrow-right-YuIIkB12.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
function Login() {
  const nav = useNavigate();
  const [role, setRole] = reactExports.useState("member");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen grid lg:grid-cols-2 bg-[color:var(--tb-ivory)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative hidden lg:block", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: hero, alt: "", className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[color:var(--tb-forest)]/90 to-[color:var(--tb-forest)]/40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full p-14 flex flex-col justify-between text-[color:var(--tb-ivory)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-[color:var(--tb-gold)]/20 ring-1 ring-[color:var(--tb-gold)] grid place-items-center font-display text-lg text-[color:var(--tb-gold)]", children: "TB" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl", children: "Team Bubbles" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] mb-3", children: "Members Portal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl leading-tight max-w-md", children: "Your community. Your contributions. Your land." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-[color:var(--tb-ivory)]/80 max-w-md", children: "Securely access your statements, documents and project updates." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center p-6 md:p-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "lg:hidden flex items-center gap-3 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full tb-gradient grid place-items-center font-display text-lg text-[color:var(--tb-gold)]", children: "TB" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl text-[color:var(--tb-forest)]", children: "Team Bubbles" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-[color:var(--tb-forest)]", children: "Welcome back" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[color:var(--tb-charcoal)]/70 mt-2", children: "Sign in to your members portal." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-7 grid grid-cols-2 p-1 bg-[color:var(--tb-beige)]/30 rounded-full text-sm", children: ["member", "admin"].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setRole(r), className: `px-4 py-2 rounded-full transition font-medium capitalize ${role === r ? "bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)]" : "text-[color:var(--tb-forest)]"}`, children: r }, r)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
        e.preventDefault();
        nav({
          to: role === "admin" ? "/admin" : "/dashboard"
        });
      }, className: "mt-6 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 16, className: "absolute left-4 top-1/2 -translate-y-1/2 text-[color:var(--tb-charcoal)]/50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", required: true, defaultValue: role === "admin" ? "admin@teambubbles.co.ke" : "member@teambubbles.co.ke", className: "w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[color:var(--tb-beige)] focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70", children: "Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 16, className: "absolute left-4 top-1/2 -translate-y-1/2 text-[color:var(--tb-charcoal)]/50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", required: true, defaultValue: "••••••••", className: "w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[color:var(--tb-beige)] focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-[color:var(--tb-charcoal)]/70", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "accent-[color:var(--tb-forest)]" }),
            " Remember me"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "text-[color:var(--tb-forest)] hover:text-[color:var(--tb-gold)]", children: "Forgot password?" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "w-full py-3.5 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold flex items-center justify-center gap-2 hover:-translate-y-0.5 transition shadow", children: [
          "Sign in ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-center mt-6 text-[color:var(--tb-charcoal)]/70", children: [
        "Not a member yet? ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/membership", className: "text-[color:var(--tb-forest)] font-semibold hover:text-[color:var(--tb-gold)]", children: "Apply to join" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center mt-8 text-[color:var(--tb-charcoal)]/50", children: "Demo portal — authentication will be wired to Lovable Cloud." })
    ] }) })
  ] });
}
export {
  Login as component
};
