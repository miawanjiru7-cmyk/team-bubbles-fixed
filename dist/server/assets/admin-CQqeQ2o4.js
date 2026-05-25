import { Q as reactExports, I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { D as DashboardLayout, W as Wallet, L as LayoutDashboard, B as Bell, F as FileText } from "./DashboardLayout-CCMRcLrU.js";
import { D as Download } from "./download-D2R51n_7.js";
import { U as Users } from "./users-Cea25KNy.js";
import { c as createLucideIcon } from "./createLucideIcon-m9prL0lZ.js";
import { L as Layers } from "./layers-d3kPnouG.js";
import { X } from "./x-B3evdZqJ.js";
import { C as CircleCheck } from "./circle-check-CGjZv8pr.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./router-ArWpfR6i.js";
const __iconNode$3 = [
  ["path", { d: "m7 7 10 10", key: "1fmybs" }],
  ["path", { d: "M17 7v10H7", key: "6fjiku" }]
];
const ArrowDownRight = createLucideIcon("arrow-down-right", __iconNode$3);
const __iconNode$2 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode);
const nav = [{
  to: "/admin",
  label: "Overview",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { size: 18 })
}, {
  to: "/admin",
  label: "Members",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 18 })
}, {
  to: "/admin",
  label: "Contributions",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 18 })
}, {
  to: "/admin",
  label: "Projects",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { size: 18 })
}, {
  to: "/admin",
  label: "Announcements",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 18 })
}, {
  to: "/admin",
  label: "Documents",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 18 })
}, {
  to: "/admin",
  label: "Audit Trail",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { size: 18 })
}, {
  to: "/admin",
  label: "Reports",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { size: 18 })
}];
const members = [{
  name: "Wanjiru Kamau",
  role: "Member",
  joined: "Mar 2022",
  status: "Active",
  balance: 0
}, {
  name: "Otieno Mwangi",
  role: "Member",
  joined: "Jul 2022",
  status: "Active",
  balance: 2e3
}, {
  name: "Aisha Noor",
  role: "Committee",
  joined: "Jan 2022",
  status: "Active",
  balance: 0
}, {
  name: "Daniel Kiprop",
  role: "Treasurer",
  joined: "Jan 2022",
  status: "Active",
  balance: 0
}, {
  name: "Grace Achieng",
  role: "Secretary",
  joined: "Jan 2022",
  status: "Active",
  balance: 0
}, {
  name: "Samuel Odhiambo",
  role: "Member",
  joined: "Sep 2023",
  status: "Arrears",
  balance: 6e3
}];
const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May"];
const collections = [420, 460, 480, 472, 496, 488];
function AnnouncementModal({
  onClose
}) {
  const [title, setTitle] = reactExports.useState("");
  const [body, setBody] = reactExports.useState("");
  const [sent, setSent] = reactExports.useState(false);
  const handleSend = () => {
    setSent(true);
    setTimeout(onClose, 1500);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/50 backdrop-blur-sm", onClick: onClose }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tb-gradient p-5 text-[color:var(--tb-ivory)] flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl", children: "New Announcement" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "p-1.5 rounded-full hover:bg-white/10 text-[color:var(--tb-ivory)]/70", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70 mb-1.5 block", children: "Title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: title, onChange: (e) => setTitle(e.target.value), className: "w-full px-4 py-3 rounded-xl bg-[color:var(--tb-beige)]/20 border border-[color:var(--tb-beige)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40 text-sm", placeholder: "e.g. Q1 General Meeting" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70 mb-1.5 block", children: "Message" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: body, onChange: (e) => setBody(e.target.value), rows: 4, className: "w-full px-4 py-3 rounded-xl bg-[color:var(--tb-beige)]/20 border border-[color:var(--tb-beige)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40 text-sm resize-none", placeholder: "Enter announcement details..." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleSend, disabled: !title || !body || sent, className: "w-full py-3 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold disabled:opacity-50 hover:-translate-y-0.5 transition shadow flex items-center justify-center gap-2", children: sent ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16 }),
          " Sent to all members!"
        ] }) : "Send Announcement" })
      ] })
    ] })
  ] });
}
function AdminDashboard() {
  const max = Math.max(...collections);
  const [announcementOpen, setAnnouncementOpen] = reactExports.useState(false);
  const [exportDone, setExportDone] = reactExports.useState(false);
  const [viewedMembers, setViewedMembers] = reactExports.useState([]);
  const handleExport = () => {
    setExportDone(true);
    setTimeout(() => setExportDone(false), 2e3);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    announcementOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(AnnouncementModal, { onClose: () => setAnnouncementOpen(false) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardLayout, { role: "Admin", name: "James Mwangi", nav, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 flex flex-wrap items-end justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] font-semibold", children: "Admin Overview" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-[color:var(--tb-forest)] mt-1", children: "Community at a glance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[color:var(--tb-charcoal)]/70 mt-1", children: "Live snapshot of membership, finances and project status." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleExport, className: `px-4 py-2.5 rounded-full border text-sm font-medium transition ${exportDone ? "bg-[color:var(--tb-gold)]/20 border-[color:var(--tb-gold)] text-[color:var(--tb-forest)]" : "bg-white border-[color:var(--tb-beige)] text-[color:var(--tb-forest)] hover:bg-[color:var(--tb-beige)]/30"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14, className: "inline mr-1.5" }),
            exportDone ? "Exported ✓" : "Export Excel"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAnnouncementOpen(true), className: "px-4 py-2.5 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] text-sm font-semibold hover:-translate-y-0.5 transition shadow", children: "+ New Announcement" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8", children: [{
        label: "Total Members",
        value: "248",
        delta: "+6",
        up: true,
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, {})
      }, {
        label: "May Collections",
        value: "KSh 488K",
        delta: "+2.4%",
        up: true,
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, {})
      }, {
        label: "Outstanding Balances",
        value: "KSh 38K",
        delta: "-12%",
        up: false,
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, {})
      }, {
        label: "Active Projects",
        value: "3",
        delta: "Phase 2 · 78%",
        up: true,
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, {})
      }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-6 border border-[color:var(--tb-beige)]/60 tb-shadow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl tb-gradient text-[color:var(--tb-gold)] grid place-items-center", children: s.icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-1 text-xs font-semibold ${s.up ? "text-emerald-700" : "text-rose-700"}`, children: [
            s.up ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownRight, { size: 14 }),
            " ",
            s.delta
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/60 mt-4", children: s.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl text-[color:var(--tb-forest)] mt-1", children: s.value })
      ] }, s.label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 bg-white rounded-2xl p-6 border border-[color:var(--tb-beige)]/60 tb-shadow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[color:var(--tb-forest)]", children: "Monthly Collections" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[color:var(--tb-charcoal)]/60 mt-1", children: "KSh thousands · last 6 months" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-sm bg-[color:var(--tb-forest)]" }),
              " Collected",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-sm bg-[color:var(--tb-gold)] ml-3" }),
              " Target"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-5 h-64", children: collections.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex items-end gap-1 h-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 rounded-t-lg tb-gradient relative", style: {
                height: `${v / max * 100}%`
              }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute -top-6 inset-x-0 text-center text-xs font-semibold text-[color:var(--tb-forest)]", children: [
                v,
                "K"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 rounded-t-lg bg-[color:var(--tb-gold)]/40", style: {
                height: `${496 / max * 100}%`
              } })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-[color:var(--tb-charcoal)]/70 font-medium", children: months[i] })
          ] }, months[i])) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl p-6 border border-[color:var(--tb-beige)]/60 tb-shadow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[color:var(--tb-forest)] mb-5", children: "Recent Activity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "relative border-l-2 border-[color:var(--tb-gold)]/30 ml-2 space-y-5", children: [{
            t: "M-Pesa payment received",
            who: "Otieno M. · KSh 2,000",
            time: "5 min ago"
          }, {
            t: "New member application",
            who: "Brian K.",
            time: "2 hours ago"
          }, {
            t: "Phase 2 progress updated",
            who: "Samuel O.",
            time: "Yesterday"
          }, {
            t: "May statement generated",
            who: "System",
            time: "2 days ago"
          }, {
            t: "Document uploaded — Survey Report",
            who: "Faith W.",
            time: "3 days ago"
          }].map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "pl-5 relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[color:var(--tb-gold)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-[color:var(--tb-forest)]", children: a.t }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-[color:var(--tb-charcoal)]/70", children: a.who }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-widest text-[color:var(--tb-charcoal)]/50 mt-0.5", children: a.time })
          ] }, i)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 tb-shadow overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex items-center justify-between border-b border-[color:var(--tb-beige)]/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[color:var(--tb-forest)]", children: "Member Management" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[color:var(--tb-charcoal)]/60 mt-1", children: "Quick view of recent activity" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "text-sm text-[color:var(--tb-forest)] font-semibold hover:text-[color:var(--tb-gold)]", children: "View all →" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "text-left text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/60 bg-[color:var(--tb-beige)]/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3", children: "Member" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3", children: "Role" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3", children: "Joined" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3", children: "Balance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: members.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-[color:var(--tb-beige)]/40 hover:bg-[color:var(--tb-beige)]/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full tb-gradient text-[color:var(--tb-gold)] grid place-items-center text-xs font-semibold", children: m.name.split(" ").map((s) => s[0]).join("") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-[color:var(--tb-forest)]", children: m.name })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 text-[color:var(--tb-charcoal)]/80", children: m.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 text-[color:var(--tb-charcoal)]/80", children: m.joined }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex text-xs px-2.5 py-1 rounded-full font-semibold ${m.status === "Active" ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`, children: m.status }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: `px-6 py-4 font-semibold ${m.balance > 0 ? "text-rose-700" : "text-[color:var(--tb-forest)]"}`, children: [
              "KSh ",
              m.balance.toLocaleString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setViewedMembers((prev) => prev.includes(m.name) ? prev : [...prev, m.name]), className: `text-xs px-3 py-1.5 rounded-full border transition ${viewedMembers.includes(m.name) ? "border-[color:var(--tb-gold)] text-[color:var(--tb-forest)] bg-[color:var(--tb-gold)]/10" : "border-[color:var(--tb-beige)] hover:bg-[color:var(--tb-beige)]/30"}`, children: viewedMembers.includes(m.name) ? "Viewed ✓" : "View" }) })
          ] }, m.name)) })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  AdminDashboard as component
};
