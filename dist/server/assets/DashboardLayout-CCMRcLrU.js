import { c as createLucideIcon } from "./createLucideIcon-m9prL0lZ.js";
import { Q as reactExports, I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { L as Link } from "./router-ArWpfR6i.js";
import { u as useRouterState, X, M as Menu } from "./x-B3evdZqJ.js";
const __iconNode$5 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$5);
const __iconNode$4 = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$4);
const __iconNode$3 = [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
];
const LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode$3);
const __iconNode$2 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
];
const Wallet = createLucideIcon("wallet", __iconNode);
function DashboardLayout({
  role,
  name,
  nav,
  children
}) {
  const [open, setOpen] = reactExports.useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[color:var(--tb-ivory)] flex", children: [
    open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 bg-black/50 z-30 lg:hidden",
        onClick: () => setOpen(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "aside",
      {
        className: `fixed lg:static z-40 inset-y-0 left-0 w-72 tb-gradient text-[color:var(--tb-ivory)] transform transition-transform duration-300 flex flex-col ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-20 px-6 flex items-center justify-between border-b border-[color:var(--tb-gold)]/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full bg-[color:var(--tb-gold)]/20 ring-1 ring-[color:var(--tb-gold)]/60 grid place-items-center font-display text-lg text-[color:var(--tb-gold)]", children: "TB" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl", children: "Team Bubbles" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] tracking-[0.25em] uppercase text-[color:var(--tb-gold)]", children: [
                  role,
                  " Portal"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                className: "lg:hidden p-1 rounded-md text-[color:var(--tb-ivory)]/70 hover:text-[color:var(--tb-gold)]",
                onClick: () => setOpen(false),
                "aria-label": "Close sidebar",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "p-4 space-y-1 flex-1 overflow-y-auto", children: nav.map((n) => {
            const active = pathname === n.to && n.label === nav.find((x) => x.to === pathname)?.label;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setOpen(false),
                className: `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${active ? "bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold shadow" : "text-[color:var(--tb-ivory)]/90 hover:bg-white/10"}`,
                children: [
                  n.icon,
                  n.label
                ]
              },
              n.label
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 border-t border-[color:var(--tb-gold)]/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 text-sm text-[color:var(--tb-ivory)]/80 hover:text-[color:var(--tb-gold)] px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 16 }),
            " Sign out"
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "h-20 bg-white/80 backdrop-blur-md border-b border-[color:var(--tb-beige)]/60 flex items-center px-5 lg:px-8 gap-4 sticky top-0 z-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            className: "lg:hidden p-2 rounded-md border border-[color:var(--tb-beige)] hover:bg-[color:var(--tb-beige)]/30 transition",
            onClick: () => setOpen(true),
            "aria-label": "Open sidebar",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 20, className: "text-[color:var(--tb-forest)]" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 max-w-md hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-[color:var(--tb-beige)]/30 border border-[color:var(--tb-beige)]/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 16, className: "text-[color:var(--tb-charcoal)]/60" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "bg-transparent outline-none text-sm flex-1",
              placeholder: "Search members, contributions, documents..."
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "relative p-2 rounded-full hover:bg-[color:var(--tb-beige)]/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 18, className: "text-[color:var(--tb-forest)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-1 right-1 w-2 h-2 rounded-full bg-[color:var(--tb-gold)]" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pl-3 border-l border-[color:var(--tb-beige)]/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right hidden sm:block", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-[color:var(--tb-forest)]", children: name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-widest uppercase text-[color:var(--tb-gold)]", children: role })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-gold)] grid place-items-center font-semibold", children: name.split(" ").map((s) => s[0]).join("").slice(0, 2) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 p-5 lg:p-8 overflow-x-hidden", children })
    ] })
  ] });
}
export {
  Bell as B,
  DashboardLayout as D,
  FileText as F,
  LayoutDashboard as L,
  Wallet as W
};
