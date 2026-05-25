import { Q as reactExports, I as jsxRuntimeExports } from "./server-D6hsK1ag.js";
import { L as Link } from "./router-ArWpfR6i.js";
import { D as DashboardLayout, W as Wallet, B as Bell, F as FileText, L as LayoutDashboard } from "./DashboardLayout-CCMRcLrU.js";
import { C as CircleCheck } from "./circle-check-CGjZv8pr.js";
import { M as MapPin } from "./map-pin-B78YAUB9.js";
import { c as createLucideIcon } from "./createLucideIcon-m9prL0lZ.js";
import { D as Download } from "./download-D2R51n_7.js";
import { C as Clock } from "./clock-tEKoPV-_.js";
import { X } from "./x-B3evdZqJ.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$4);
const __iconNode$3 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$3);
const __iconNode$2 = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$1);
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const nav = [{
  to: "/dashboard",
  label: "Overview",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { size: 18 })
}, {
  to: "/dashboard",
  label: "Contributions",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 18 })
}, {
  to: "/dashboard",
  label: "My Plots",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 18 })
}, {
  to: "/dashboard",
  label: "Documents",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 18 })
}, {
  to: "/dashboard",
  label: "Announcements",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 18 })
}, {
  to: "/dashboard",
  label: "Profile",
  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 18 })
}];
const contributions = [{
  date: "2026 May",
  amount: 2e3,
  status: "Paid",
  ref: "MPS-44821"
}, {
  date: "2026 Apr",
  amount: 2e3,
  status: "Paid",
  ref: "MPS-44103"
}, {
  date: "2026 Mar",
  amount: 2e3,
  status: "Paid",
  ref: "MPS-43512"
}, {
  date: "2026 Feb",
  amount: 2e3,
  status: "Paid",
  ref: "MPS-43009"
}, {
  date: "2026 Jan",
  amount: 2e3,
  status: "Paid",
  ref: "MPS-42301"
}, {
  date: "2025 Dec",
  amount: 2e3,
  status: "Paid",
  ref: "MPS-41788"
}];
function MpesaModal({
  onClose
}) {
  const [step, setStep] = reactExports.useState("enter");
  const [phone, setPhone] = reactExports.useState("");
  const [amount] = reactExports.useState(2e3);
  const [timer, setTimer] = reactExports.useState(60);
  const [checkoutId, setCheckoutId] = reactExports.useState("");
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const [receipt, setReceipt] = reactExports.useState("");
  const fmt = (n) => n.replace(/\D/g, "").slice(0, 10);
  const handleSend = async () => {
    setStep("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/mpesa/stkpush", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          phone: `0${phone.replace(/^0/, "")}`,
          amount,
          accountRef: "TeamBubbles",
          description: "Monthly Contribution June 2026"
        })
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setErrorMsg(data.error ?? "Failed to send STK push. Please try again.");
        setStep("error");
        return;
      }
      setCheckoutId(data.checkoutRequestId ?? "");
      setStep("waiting");
      let t = 60;
      setTimer(t);
      const iv = setInterval(async () => {
        t -= 5;
        setTimer(Math.max(t, 0));
        try {
          const qRes = await fetch("/api/mpesa/query", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              checkoutRequestId: data.checkoutRequestId
            })
          });
          const qData = await qRes.json();
          if (qData.resultCode === "0") {
            clearInterval(iv);
            setReceipt(`Ref: ${data.checkoutRequestId?.slice(-8).toUpperCase()}`);
            setStep("success");
          } else if (qData.resultCode === "1032") {
            clearInterval(iv);
            setErrorMsg("Payment cancelled. You did not enter your PIN.");
            setStep("error");
          } else if (qData.resultCode === "1037") {
            clearInterval(iv);
            setErrorMsg("Request timed out. The STK push was not responded to.");
            setStep("error");
          }
        } catch {
        }
        if (t <= 0) {
          clearInterval(iv);
          if (step === "waiting") {
            setErrorMsg("Payment timed out. Please try again or pay manually via Paybill.");
            setStep("error");
          }
        }
      }, 5e3);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Network error. Check your connection.");
      setStep("error");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/60 backdrop-blur-sm", onClick: step === "success" ? onClose : void 0 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tb-gradient p-6 text-[color:var(--tb-ivory)] flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full bg-[color:var(--tb-gold)]/20 ring-1 ring-[color:var(--tb-gold)]/60 grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { size: 20, className: "text-[color:var(--tb-gold)]" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl", children: "M-Pesa Payment" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-[0.2em] uppercase text-[color:var(--tb-gold)]", children: "Secure STK Push" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "p-1.5 rounded-full hover:bg-white/10 text-[color:var(--tb-ivory)]/70 hover:text-white transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
        step === "enter" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[color:var(--tb-beige)]/30 rounded-2xl p-4 mb-5 border border-[color:var(--tb-beige)]/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[color:var(--tb-charcoal)]/70", children: "Payment for" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[color:var(--tb-forest)]", children: "June 2026 Contribution" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[color:var(--tb-charcoal)]/70 text-sm", children: "Amount" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-2xl text-[color:var(--tb-forest)]", children: [
                "KSh ",
                amount.toLocaleString()
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block mb-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70", children: "M-Pesa Phone Number" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-3 rounded-xl bg-[color:var(--tb-beige)]/20 border border-[color:var(--tb-beige)]/60 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-[color:var(--tb-forest)]", children: "+254" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-5 bg-[color:var(--tb-beige)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "tel", value: phone, onChange: (e) => setPhone(fmt(e.target.value)), className: "bg-transparent outline-none text-sm flex-1 text-[color:var(--tb-charcoal)]", placeholder: "7XX XXX XXX", maxLength: 10 })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[color:var(--tb-charcoal)]/60 mb-5 leading-relaxed", children: [
            "An STK push will be sent to ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              "+254 ",
              phone
            ] }),
            ". Enter your M-Pesa PIN on your phone to complete payment."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleSend, disabled: phone.length < 9, className: "w-full py-3.5 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 transition shadow-md", children: [
            "Send STK Push → +254 ",
            phone || "7XXXXXXXX"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-center mt-3 text-[color:var(--tb-charcoal)]/50", children: [
            "Or: Paybill ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "522522" }),
            " · Account ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "TeamBubbles" }),
            " · KSh ",
            amount.toLocaleString()
          ] })
        ] }),
        step === "sending" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-10 flex flex-col items-center gap-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 44, className: "animate-spin text-[color:var(--tb-gold)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl text-[color:var(--tb-forest)]", children: "Sending STK Push…" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-[color:var(--tb-charcoal)]/60", children: [
            "Reaching your phone at +254 ",
            phone
          ] })
        ] }),
        step === "waiting" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-8 flex flex-col items-center gap-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-[color:var(--tb-gold)]/15 border-4 border-[color:var(--tb-gold)]/30 grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl text-[color:var(--tb-forest)]", children: timer }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl text-[color:var(--tb-forest)]", children: "Check your phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-[color:var(--tb-charcoal)]/70 max-w-xs leading-relaxed", children: [
            "A prompt has been sent to ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
              "+254 ",
              phone
            ] }),
            ". Enter your ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "M-Pesa PIN" }),
            " to complete the payment."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-[color:var(--tb-beige)]/40 rounded-full h-1.5 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-[color:var(--tb-gold)] rounded-full transition-all duration-1000", style: {
            width: `${(60 - timer) / 60 * 100}%`
          } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[color:var(--tb-charcoal)]/50", children: "Checking payment status…" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
            setErrorMsg("You can pay manually via Paybill if you didn't receive a prompt.");
            setStep("error");
          }, className: "text-xs text-[color:var(--tb-charcoal)]/60 hover:text-[color:var(--tb-forest)] underline", children: "I didn't receive a prompt" })
        ] }),
        step === "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-8 flex flex-col items-center gap-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-[color:var(--tb-gold)]/20 border-4 border-[color:var(--tb-gold)]/40 grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 36, className: "text-[color:var(--tb-forest)]" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl text-[color:var(--tb-forest)]", children: "Payment Confirmed!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[color:var(--tb-beige)]/30 rounded-xl px-5 py-3 border border-[color:var(--tb-beige)]/60 text-sm text-[color:var(--tb-charcoal)]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70", children: "Amount" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                "KSh ",
                amount.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-8 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70", children: "Phone" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                "+254 ",
                phone
              ] })
            ] }),
            receipt && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-8 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70", children: "Receipt" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: receipt })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[color:var(--tb-charcoal)]/60", children: "June 2026 contribution recorded. Your dashboard will update shortly." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "mt-2 w-full py-3 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold hover:-translate-y-0.5 transition shadow", children: "Done" })
        ] }),
        step === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-8 flex flex-col items-center gap-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-red-50 border-2 border-red-200 grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 28, className: "text-red-500" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl text-[color:var(--tb-forest)]", children: "Payment Failed" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[color:var(--tb-charcoal)]/70 max-w-xs leading-relaxed", children: errorMsg }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full bg-[color:var(--tb-beige)]/30 rounded-2xl p-4 border border-[color:var(--tb-beige)]/60 text-sm text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-[color:var(--tb-forest)] mb-1", children: "Pay manually via Paybill:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              "Paybill: ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "522522" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              "Account: ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "TeamBubbles" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              "Amount: ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                "KSh ",
                amount.toLocaleString()
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
            setStep("enter");
            setErrorMsg("");
          }, className: "w-full py-3 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold hover:-translate-y-0.5 transition shadow", children: "Try Again" })
        ] })
      ] })
    ] })
  ] });
}
function MemberDashboard() {
  const [mpesaOpen, setMpesaOpen] = reactExports.useState(false);
  const [downloadedDocs, setDownloadedDocs] = reactExports.useState([]);
  const [statementDownloaded, setStatementDownloaded] = reactExports.useState(false);
  const [activeSection, setActiveSection] = reactExports.useState("Overview");
  const handleDocDownload = (doc) => {
    setDownloadedDocs((prev) => [...prev, doc]);
    setTimeout(() => setDownloadedDocs((prev) => prev.filter((d) => d !== doc)), 2e3);
  };
  const handleStatementDownload = () => {
    setStatementDownloaded(true);
    setTimeout(() => setStatementDownloaded(false), 2e3);
  };
  nav.map((n) => ({
    ...n,
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { onClick: () => setActiveSection(n.label), children: n.icon })
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    mpesaOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(MpesaModal, { onClose: () => setMpesaOpen(false) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DashboardLayout, { role: "Member", name: "Wanjiru Kamau", nav, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] font-semibold", children: "Member Overview" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-[color:var(--tb-forest)] mt-1", children: "Karibu, Wanjiru." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[color:var(--tb-charcoal)]/70 mt-1", children: "Here's a snapshot of your contributions and community activity." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8", children: [{
        label: "Total Contributed",
        value: "KSh 96,000",
        sub: "48 months",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, {}),
        tone: "bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)]"
      }, {
        label: "Current Balance",
        value: "KSh 0",
        sub: "Up to date ✓",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, {}),
        tone: "bg-white"
      }, {
        label: "Plots Owned",
        value: "1",
        sub: "Phase 1 · Plot #042",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, {}),
        tone: "bg-white"
      }, {
        label: "Member Since",
        value: "2022",
        sub: "Active member",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, {}),
        tone: "bg-white"
      }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-2xl p-6 border border-[color:var(--tb-beige)]/60 tb-shadow ${s.tone}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-11 h-11 rounded-xl grid place-items-center mb-4 ${s.tone.includes("forest") ? "bg-[color:var(--tb-gold)]/20 text-[color:var(--tb-gold)]" : "bg-[color:var(--tb-beige)]/40 text-[color:var(--tb-forest)]"}`, children: s.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest opacity-70", children: s.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl mt-1", children: s.value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs opacity-70 mt-1", children: s.sub })
      ] }, s.label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 tb-shadow overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex items-center justify-between border-b border-[color:var(--tb-beige)]/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[color:var(--tb-forest)]", children: "Contribution History" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[color:var(--tb-charcoal)]/60 mt-1", children: "Last 6 months" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleStatementDownload, className: `inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm transition font-medium ${statementDownloaded ? "bg-[color:var(--tb-gold)]/20 text-[color:var(--tb-forest)]" : "bg-[color:var(--tb-beige)]/40 text-[color:var(--tb-forest)] hover:bg-[color:var(--tb-beige)]/70"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14 }),
              statementDownloaded ? "Downloaded ✓" : "Statement"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "text-left text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/60 bg-[color:var(--tb-beige)]/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3", children: "Month" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3", children: "Amount" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3", children: "Reference" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-6 py-3", children: "Status" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: contributions.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-[color:var(--tb-beige)]/40 hover:bg-[color:var(--tb-beige)]/10", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 font-medium text-[color:var(--tb-forest)]", children: c.date }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-6 py-4", children: [
                "KSh ",
                c.amount.toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 text-[color:var(--tb-charcoal)]/70", children: c.ref }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-[color:var(--tb-gold)]/15 text-[color:var(--tb-forest)] font-semibold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12 }),
                " ",
                c.status
              ] }) })
            ] }, c.ref)) })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 tb-shadow p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[color:var(--tb-forest)] mb-4", children: "Announcements" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4", children: [{
              t: "Q4 General Meeting",
              d: "Sat 14 Dec · Nairobi",
              i: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 14 })
            }, {
              t: "Phase 2 road update",
              d: "65% complete",
              i: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14 })
            }, {
              t: "May statements ready",
              d: "Available for download",
              i: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14 })
            }].map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-[color:var(--tb-gold)]/15 text-[color:var(--tb-forest)] grid place-items-center shrink-0", children: a.i }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-[color:var(--tb-forest)]", children: a.t }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-[color:var(--tb-charcoal)]/60 mt-0.5", children: a.d })
              ] })
            ] }, a.t)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl tb-gradient text-[color:var(--tb-ivory)] p-6 tb-shadow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-[color:var(--tb-gold)]", children: "Next Contribution" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl mt-2", children: "KSh 2,000" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-[color:var(--tb-ivory)]/80 mt-1 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 }),
              " Due 5 June 2026"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMpesaOpen(true), className: "mt-4 w-full py-2.5 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold hover:-translate-y-0.5 transition shadow", children: "Pay via M-Pesa" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { size: 12, className: "text-[color:var(--tb-ivory)]/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[color:var(--tb-ivory)]/60", children: "STK Push to your phone" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid lg:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 tb-shadow p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[color:var(--tb-forest)] mb-4", children: "My Documents" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-[color:var(--tb-beige)]/40", children: ["Membership Certificate", "Plot Allocation Letter — Phase 1 #042", "Sale Agreement", "Title Deed Copy", "Constitution 2024"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "py-3 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 16, className: "text-[color:var(--tb-gold)]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: d })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => handleDocDownload(d), className: `text-xs font-semibold flex items-center gap-1 transition ${downloadedDocs.includes(d) ? "text-[color:var(--tb-gold)]" : "text-[color:var(--tb-forest)] hover:text-[color:var(--tb-gold)]"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 12 }),
              downloadedDocs.includes(d) ? "Done ✓" : "Download"
            ] })
          ] }, d)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 tb-shadow p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[color:var(--tb-forest)] mb-4", children: "Project Participation" }),
          [{
            name: "Summit View Garden — Phase 1",
            plot: "Plot #042",
            progress: 100
          }, {
            name: "Summit View Garden — Phase 2",
            plot: "Eligible for allocation",
            progress: 78
          }].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 last:mb-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[color:var(--tb-forest)]", children: p.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[color:var(--tb-gold)] font-semibold", children: [
                p.progress,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-[color:var(--tb-charcoal)]/60 mt-0.5", children: p.plot }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 mt-2 rounded-full bg-[color:var(--tb-beige)]/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full tb-gradient", style: {
              width: `${p.progress}%`
            } }) })
          ] }, p.name)),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/projects", className: "text-sm text-[color:var(--tb-forest)] font-semibold hover:text-[color:var(--tb-gold)]", children: "View all projects →" })
        ] })
      ] })
    ] })
  ] });
}
export {
  MemberDashboard as component
};
