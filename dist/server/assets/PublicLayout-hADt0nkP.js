import { Q as reactExports, I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { L as Link } from "./router-ArWpfR6i.js";
import { u as useRouterState, X, M as Menu } from "./x-B3evdZqJ.js";
import { M as MapPin } from "./map-pin-B78YAUB9.js";
import { c as createLucideIcon } from "./createLucideIcon-m9prL0lZ.js";
import { M as Mail } from "./mail-CZalpghq.js";
const __iconNode = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode);
const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/membership", label: "Membership" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  reactExports.useEffect(() => setOpen(false), [pathname]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[color:var(--tb-ivory)]/90 backdrop-blur-md shadow-sm" : "bg-transparent"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-3 group", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full tb-gradient grid place-items-center text-[color:var(--tb-gold)] font-display text-xl font-bold ring-1 ring-[color:var(--tb-gold)]/40", children: "TB" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold text-[color:var(--tb-forest)]", children: "Team Bubbles" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-[0.2em] uppercase text-[color:var(--tb-gold)]", children: "Community · Land · Trust" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-1", children: links.map((l) => {
            const active = pathname === l.to;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: l.to,
                className: `px-4 py-2 rounded-full text-sm font-medium transition-all ${active ? "bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)]" : "text-[color:var(--tb-charcoal)] hover:bg-[color:var(--tb-beige)]/40"}`,
                children: l.label
              },
              l.to
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/login",
                className: "px-4 py-2 text-sm font-medium text-[color:var(--tb-forest)] hover:text-[color:var(--tb-gold)] transition",
                children: "Member Login"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/membership",
                className: "px-5 py-2.5 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all",
                children: "Become a Member"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              "aria-label": "Toggle menu",
              className: "lg:hidden p-2 rounded-md text-[color:var(--tb-forest)]",
              onClick: () => setOpen((o) => !o),
              children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 24 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 24 })
            }
          )
        ] }),
        open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden bg-[color:var(--tb-ivory)] border-t border-[color:var(--tb-beige)]/50 shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 flex flex-col gap-1", children: [
          links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: l.to,
              className: "px-4 py-3 rounded-lg text-[color:var(--tb-charcoal)] hover:bg-[color:var(--tb-beige)]/30",
              children: l.label
            },
            l.to
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-[color:var(--tb-beige)]/60 my-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "px-4 py-3 rounded-lg font-medium text-[color:var(--tb-forest)]", children: "Member Login" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/membership",
              className: "px-4 py-3 rounded-lg bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold text-center",
              children: "Become a Member"
            }
          )
        ] }) })
      ]
    }
  );
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "tb-gradient text-[color:var(--tb-ivory)] mt-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full bg-[color:var(--tb-gold)]/20 ring-1 ring-[color:var(--tb-gold)]/60 grid place-items-center font-display text-lg text-[color:var(--tb-gold)]", children: "TB" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl", children: "Team Bubbles" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[color:var(--tb-ivory)]/80 leading-relaxed", children: "A trusted land-owning community building generational value through transparency, unity, and sustainable development." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-xl mb-4 text-[color:var(--tb-gold)]", children: "Explore" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-sm", children: [
          ["About", "/about"],
          ["Projects", "/projects"],
          ["Membership", "/membership"],
          ["Gallery", "/gallery"],
          ["Contact", "/contact"]
        ].map(([l, to]) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, className: "hover:text-[color:var(--tb-gold)] transition", children: l }) }, to)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-xl mb-4 text-[color:var(--tb-gold)]", children: "Members" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "hover:text-[color:var(--tb-gold)]", children: "Member Login" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", className: "hover:text-[color:var(--tb-gold)]", children: "Member Portal" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", className: "hover:text-[color:var(--tb-gold)]", children: "Admin Dashboard" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/membership", className: "hover:text-[color:var(--tb-gold)]", children: "Join Team Bubbles" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-xl mb-4 text-[color:var(--tb-gold)]", children: "Get in touch" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "mt-0.5 text-[color:var(--tb-gold)]" }),
            " Nairobi, Kenya · Projects in Nanyuki"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16, className: "mt-0.5 text-[color:var(--tb-gold)]" }),
            " +254 700 000 000"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 16, className: "mt-0.5 text-[color:var(--tb-gold)]" }),
            " info@teambubbles.co.ke"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-[color:var(--tb-gold)]/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-[color:var(--tb-ivory)]/70", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Team Bubbles Community. All rights reserved."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Built with transparency · Nairobi · Nanyuki" })
    ] }) })
  ] });
}
function PublicLayout({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-[color:var(--tb-ivory)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 pt-20", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
function Section({
  eyebrow,
  title,
  subtitle,
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: `max-w-7xl mx-auto px-5 lg:px-8 py-20 ${className}`, children: [
    (eyebrow || title || subtitle) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mb-12", children: [
      eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] font-semibold mb-3", children: eyebrow }),
      title && /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl text-[color:var(--tb-forest)] leading-tight mb-4", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-divider mb-5" }),
      subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-[color:var(--tb-charcoal)]/75 leading-relaxed", children: subtitle })
    ] }),
    children
  ] });
}
export {
  Phone as P,
  Section as S,
  PublicLayout as a
};
