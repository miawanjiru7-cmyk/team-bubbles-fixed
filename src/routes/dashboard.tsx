import { createFileRoute, Link } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import {
  LayoutDashboard, Wallet, FileText, Bell, MapPin, User,
  Download, TrendingUp, CheckCircle2, Clock, X, Smartphone,
  Loader2, AlertCircle,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dashboard")({ component: MemberDashboard });

const nav = [
  { to: "/dashboard", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/dashboard", label: "Contributions", icon: <Wallet size={18} /> },
  { to: "/dashboard", label: "My Plots", icon: <MapPin size={18} /> },
  { to: "/dashboard", label: "Documents", icon: <FileText size={18} /> },
  { to: "/dashboard", label: "Announcements", icon: <Bell size={18} /> },
  { to: "/dashboard", label: "Profile", icon: <User size={18} /> },
];

const contributions = [
  { date: "2026 May", amount: 2000, status: "Paid", ref: "MPS-44821" },
  { date: "2026 Apr", amount: 2000, status: "Paid", ref: "MPS-44103" },
  { date: "2026 Mar", amount: 2000, status: "Paid", ref: "MPS-43512" },
  { date: "2026 Feb", amount: 2000, status: "Paid", ref: "MPS-43009" },
  { date: "2026 Jan", amount: 2000, status: "Paid", ref: "MPS-42301" },
  { date: "2025 Dec", amount: 2000, status: "Paid", ref: "MPS-41788" },
];

type MpesaStep = "enter" | "sending" | "waiting" | "success" | "error";

function MpesaModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<MpesaStep>("enter");
  const [phone, setPhone] = useState("");
  const [amount] = useState(2000);
  const [timer, setTimer] = useState(60);
  const [checkoutId, setCheckoutId] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [receipt, setReceipt] = useState("");

  const fmt = (n: string) => n.replace(/\D/g, "").slice(0, 10);

  const handleSend = async () => {
    setStep("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/mpesa/stkpush", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: `0${phone.replace(/^0/, "")}`,
          amount,
          accountRef: "TeamBubbles",
          description: "Monthly Contribution June 2026",
        }),
      });

      const data = await res.json() as { checkoutRequestId?: string; error?: string };

      if (!res.ok || data.error) {
        setErrorMsg(data.error ?? "Failed to send STK push. Please try again.");
        setStep("error");
        return;
      }

      setCheckoutId(data.checkoutRequestId ?? "");
      setStep("waiting");

      // Poll every 5 seconds for up to 60 seconds
      let t = 60;
      setTimer(t);
      const iv = setInterval(async () => {
        t -= 5;
        setTimer(Math.max(t, 0));

        try {
          const qRes = await fetch("/api/mpesa/query", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ checkoutRequestId: data.checkoutRequestId }),
          });
          const qData = await qRes.json() as { resultCode?: string; resultDesc?: string; responseCode?: string };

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
          // ResultCode undefined / ResponseCode "1" = still pending, keep polling
        } catch {
          // network blip — keep polling
        }

        if (t <= 0) {
          clearInterval(iv);
          if (step === "waiting") {
            setErrorMsg("Payment timed out. Please try again or pay manually via Paybill.");
            setStep("error");
          }
        }
      }, 5000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Network error. Check your connection.");
      setStep("error");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={step === "success" ? onClose : undefined} />
      <div className="relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="tb-gradient p-6 text-[color:var(--tb-ivory)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[color:var(--tb-gold)]/20 ring-1 ring-[color:var(--tb-gold)]/60 grid place-items-center">
              <Smartphone size={20} className="text-[color:var(--tb-gold)]" />
            </div>
            <div>
              <div className="font-display text-xl">M-Pesa Payment</div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[color:var(--tb-gold)]">Secure STK Push</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-[color:var(--tb-ivory)]/70 hover:text-white transition"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6">
          {step === "enter" && (
            <>
              <div className="bg-[color:var(--tb-beige)]/30 rounded-2xl p-4 mb-5 border border-[color:var(--tb-beige)]/60">
                <div className="flex justify-between text-sm">
                  <span className="text-[color:var(--tb-charcoal)]/70">Payment for</span>
                  <span className="font-semibold text-[color:var(--tb-forest)]">June 2026 Contribution</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-[color:var(--tb-charcoal)]/70 text-sm">Amount</span>
                  <span className="font-display text-2xl text-[color:var(--tb-forest)]">KSh {amount.toLocaleString()}</span>
                </div>
              </div>

              <label className="block mb-1.5">
                <span className="text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70">M-Pesa Phone Number</span>
              </label>
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[color:var(--tb-beige)]/20 border border-[color:var(--tb-beige)]/60 mb-5">
                <span className="text-sm font-semibold text-[color:var(--tb-forest)]">+254</span>
                <div className="w-px h-5 bg-[color:var(--tb-beige)]" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(fmt(e.target.value))}
                  className="bg-transparent outline-none text-sm flex-1 text-[color:var(--tb-charcoal)]"
                  placeholder="7XX XXX XXX"
                  maxLength={10}
                />
              </div>

              <p className="text-xs text-[color:var(--tb-charcoal)]/60 mb-5 leading-relaxed">
                An STK push will be sent to <strong>+254 {phone}</strong>. Enter your M-Pesa PIN on your phone to complete payment.
              </p>

              <button
                onClick={handleSend}
                disabled={phone.length < 9}
                className="w-full py-3.5 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 transition shadow-md"
              >
                Send STK Push → +254 {phone || "7XXXXXXXX"}
              </button>
              <p className="text-xs text-center mt-3 text-[color:var(--tb-charcoal)]/50">
                Or: Paybill <strong>522522</strong> · Account <strong>TeamBubbles</strong> · KSh {amount.toLocaleString()}
              </p>
            </>
          )}

          {step === "sending" && (
            <div className="py-10 flex flex-col items-center gap-4 text-center">
              <Loader2 size={44} className="animate-spin text-[color:var(--tb-gold)]" />
              <div className="font-display text-xl text-[color:var(--tb-forest)]">Sending STK Push…</div>
              <p className="text-sm text-[color:var(--tb-charcoal)]/60">Reaching your phone at +254 {phone}</p>
            </div>
          )}

          {step === "waiting" && (
            <div className="py-8 flex flex-col items-center gap-4 text-center">
              <div className="w-20 h-20 rounded-full bg-[color:var(--tb-gold)]/15 border-4 border-[color:var(--tb-gold)]/30 grid place-items-center">
                <span className="font-display text-3xl text-[color:var(--tb-forest)]">{timer}</span>
              </div>
              <div className="font-display text-xl text-[color:var(--tb-forest)]">Check your phone</div>
              <p className="text-sm text-[color:var(--tb-charcoal)]/70 max-w-xs leading-relaxed">
                A prompt has been sent to <strong>+254 {phone}</strong>. Enter your <strong>M-Pesa PIN</strong> to complete the payment.
              </p>
              <div className="w-full bg-[color:var(--tb-beige)]/40 rounded-full h-1.5 overflow-hidden">
                <div
                  className="h-full bg-[color:var(--tb-gold)] rounded-full transition-all duration-1000"
                  style={{ width: `${((60 - timer) / 60) * 100}%` }}
                />
              </div>
              <p className="text-xs text-[color:var(--tb-charcoal)]/50">Checking payment status…</p>
              <button
                onClick={() => { setErrorMsg("You can pay manually via Paybill if you didn't receive a prompt."); setStep("error"); }}
                className="text-xs text-[color:var(--tb-charcoal)]/60 hover:text-[color:var(--tb-forest)] underline"
              >
                I didn't receive a prompt
              </button>
            </div>
          )}

          {step === "success" && (
            <div className="py-8 flex flex-col items-center gap-4 text-center">
              <div className="w-20 h-20 rounded-full bg-[color:var(--tb-gold)]/20 border-4 border-[color:var(--tb-gold)]/40 grid place-items-center">
                <CheckCircle2 size={36} className="text-[color:var(--tb-forest)]" />
              </div>
              <div className="font-display text-2xl text-[color:var(--tb-forest)]">Payment Confirmed!</div>
              <div className="bg-[color:var(--tb-beige)]/30 rounded-xl px-5 py-3 border border-[color:var(--tb-beige)]/60 text-sm text-[color:var(--tb-charcoal)]">
                <div className="flex justify-between gap-8"><span className="opacity-70">Amount</span><strong>KSh {amount.toLocaleString()}</strong></div>
                <div className="flex justify-between gap-8 mt-1"><span className="opacity-70">Phone</span><strong>+254 {phone}</strong></div>
                {receipt && <div className="flex justify-between gap-8 mt-1"><span className="opacity-70">Receipt</span><strong>{receipt}</strong></div>}
              </div>
              <p className="text-xs text-[color:var(--tb-charcoal)]/60">June 2026 contribution recorded. Your dashboard will update shortly.</p>
              <button
                onClick={onClose}
                className="mt-2 w-full py-3 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold hover:-translate-y-0.5 transition shadow"
              >
                Done
              </button>
            </div>
          )}

          {step === "error" && (
            <div className="py-8 flex flex-col items-center gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-red-50 border-2 border-red-200 grid place-items-center">
                <AlertCircle size={28} className="text-red-500" />
              </div>
              <div className="font-display text-xl text-[color:var(--tb-forest)]">Payment Failed</div>
              <p className="text-sm text-[color:var(--tb-charcoal)]/70 max-w-xs leading-relaxed">{errorMsg}</p>
              <div className="w-full bg-[color:var(--tb-beige)]/30 rounded-2xl p-4 border border-[color:var(--tb-beige)]/60 text-sm text-left">
                <p className="font-semibold text-[color:var(--tb-forest)] mb-1">Pay manually via Paybill:</p>
                <p>Paybill: <strong>522522</strong></p>
                <p>Account: <strong>TeamBubbles</strong></p>
                <p>Amount: <strong>KSh {amount.toLocaleString()}</strong></p>
              </div>
              <button
                onClick={() => { setStep("enter"); setErrorMsg(""); }}
                className="w-full py-3 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold hover:-translate-y-0.5 transition shadow"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MemberDashboard() {
  const [mpesaOpen, setMpesaOpen] = useState(false);
  const [downloadedDocs, setDownloadedDocs] = useState<string[]>([]);
  const [statementDownloaded, setStatementDownloaded] = useState(false);
  const [activeSection, setActiveSection] = useState("Overview");

  const handleDocDownload = (doc: string) => {
    setDownloadedDocs((prev) => [...prev, doc]);
    setTimeout(() => setDownloadedDocs((prev) => prev.filter((d) => d !== doc)), 2000);
  };

  const handleStatementDownload = () => {
    setStatementDownloaded(true);
    setTimeout(() => setStatementDownloaded(false), 2000);
  };

  const navWithClick = nav.map((n) => ({
    ...n,
    icon: (
      <span onClick={() => setActiveSection(n.label)}>
        {n.icon}
      </span>
    ),
  }));

  return (
    <>
      {mpesaOpen && <MpesaModal onClose={() => setMpesaOpen(false)} />}

      <DashboardLayout role="Member" name="Wanjiru Kamau" nav={nav}>
        {/* Greeting */}
        <div className="mb-8">
          <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] font-semibold">Member Overview</div>
          <h1 className="font-display text-4xl text-[color:var(--tb-forest)] mt-1">Karibu, Wanjiru.</h1>
          <p className="text-[color:var(--tb-charcoal)]/70 mt-1">Here's a snapshot of your contributions and community activity.</p>
        </div>

        {/* Stat cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {[
            { label: "Total Contributed", value: "KSh 96,000", sub: "48 months", icon: <Wallet />, tone: "bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)]" },
            { label: "Current Balance", value: "KSh 0", sub: "Up to date ✓", icon: <CheckCircle2 />, tone: "bg-white" },
            { label: "Plots Owned", value: "1", sub: "Phase 1 · Plot #042", icon: <MapPin />, tone: "bg-white" },
            { label: "Member Since", value: "2022", sub: "Active member", icon: <TrendingUp />, tone: "bg-white" },
          ].map((s) => (
            <div key={s.label} className={`rounded-2xl p-6 border border-[color:var(--tb-beige)]/60 tb-shadow ${s.tone}`}>
              <div className={`w-11 h-11 rounded-xl grid place-items-center mb-4 ${s.tone.includes("forest") ? "bg-[color:var(--tb-gold)]/20 text-[color:var(--tb-gold)]" : "bg-[color:var(--tb-beige)]/40 text-[color:var(--tb-forest)]"}`}>{s.icon}</div>
              <div className="text-xs uppercase tracking-widest opacity-70">{s.label}</div>
              <div className="font-display text-3xl mt-1">{s.value}</div>
              <div className="text-xs opacity-70 mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Contributions table */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 tb-shadow overflow-hidden">
            <div className="p-6 flex items-center justify-between border-b border-[color:var(--tb-beige)]/50">
              <div>
                <h3 className="font-display text-xl text-[color:var(--tb-forest)]">Contribution History</h3>
                <p className="text-xs text-[color:var(--tb-charcoal)]/60 mt-1">Last 6 months</p>
              </div>
              <button
                onClick={handleStatementDownload}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm transition font-medium ${
                  statementDownloaded
                    ? "bg-[color:var(--tb-gold)]/20 text-[color:var(--tb-forest)]"
                    : "bg-[color:var(--tb-beige)]/40 text-[color:var(--tb-forest)] hover:bg-[color:var(--tb-beige)]/70"
                }`}
              >
                <Download size={14} />
                {statementDownloaded ? "Downloaded ✓" : "Statement"}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/60 bg-[color:var(--tb-beige)]/20">
                    <th className="px-6 py-3">Month</th>
                    <th className="px-6 py-3">Amount</th>
                    <th className="px-6 py-3">Reference</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {contributions.map((c) => (
                    <tr key={c.ref} className="border-t border-[color:var(--tb-beige)]/40 hover:bg-[color:var(--tb-beige)]/10">
                      <td className="px-6 py-4 font-medium text-[color:var(--tb-forest)]">{c.date}</td>
                      <td className="px-6 py-4">KSh {c.amount.toLocaleString()}</td>
                      <td className="px-6 py-4 text-[color:var(--tb-charcoal)]/70">{c.ref}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-[color:var(--tb-gold)]/15 text-[color:var(--tb-forest)] font-semibold">
                          <CheckCircle2 size={12} /> {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sidebar cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 tb-shadow p-6">
              <h3 className="font-display text-xl text-[color:var(--tb-forest)] mb-4">Announcements</h3>
              <ul className="space-y-4">
                {[
                  { t: "Q4 General Meeting", d: "Sat 14 Dec · Nairobi", i: <Bell size={14} /> },
                  { t: "Phase 2 road update", d: "65% complete", i: <MapPin size={14} /> },
                  { t: "May statements ready", d: "Available for download", i: <FileText size={14} /> },
                ].map((a) => (
                  <li key={a.t} className="flex gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[color:var(--tb-gold)]/15 text-[color:var(--tb-forest)] grid place-items-center shrink-0">{a.i}</div>
                    <div>
                      <div className="font-semibold text-[color:var(--tb-forest)]">{a.t}</div>
                      <div className="text-xs text-[color:var(--tb-charcoal)]/60 mt-0.5">{a.d}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* M-Pesa Pay card */}
            <div className="rounded-2xl tb-gradient text-[color:var(--tb-ivory)] p-6 tb-shadow">
              <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--tb-gold)]">Next Contribution</div>
              <div className="font-display text-3xl mt-2">KSh 2,000</div>
              <div className="text-sm text-[color:var(--tb-ivory)]/80 mt-1 flex items-center gap-1.5">
                <Clock size={14} /> Due 5 June 2026
              </div>
              <button
                onClick={() => setMpesaOpen(true)}
                className="mt-4 w-full py-2.5 rounded-full bg-[color:var(--tb-gold)] text-[color:var(--tb-forest)] font-semibold hover:-translate-y-0.5 transition shadow"
              >
                Pay via M-Pesa
              </button>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Smartphone size={12} className="text-[color:var(--tb-ivory)]/50" />
                <p className="text-[10px] text-[color:var(--tb-ivory)]/60">STK Push to your phone</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid lg:grid-cols-2 gap-6">
          {/* Documents */}
          <div className="bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 tb-shadow p-6">
            <h3 className="font-display text-xl text-[color:var(--tb-forest)] mb-4">My Documents</h3>
            <ul className="divide-y divide-[color:var(--tb-beige)]/40">
              {[
                "Membership Certificate",
                "Plot Allocation Letter — Phase 1 #042",
                "Sale Agreement",
                "Title Deed Copy",
                "Constitution 2024",
              ].map((d) => (
                <li key={d} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-[color:var(--tb-gold)]" />
                    <span className="text-sm">{d}</span>
                  </div>
                  <button
                    onClick={() => handleDocDownload(d)}
                    className={`text-xs font-semibold flex items-center gap-1 transition ${
                      downloadedDocs.includes(d)
                        ? "text-[color:var(--tb-gold)]"
                        : "text-[color:var(--tb-forest)] hover:text-[color:var(--tb-gold)]"
                    }`}
                  >
                    <Download size={12} />
                    {downloadedDocs.includes(d) ? "Done ✓" : "Download"}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div className="bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 tb-shadow p-6">
            <h3 className="font-display text-xl text-[color:var(--tb-forest)] mb-4">Project Participation</h3>
            {[
              { name: "Summit View Garden — Phase 1", plot: "Plot #042", progress: 100 },
              { name: "Summit View Garden — Phase 2", plot: "Eligible for allocation", progress: 78 },
            ].map((p) => (
              <div key={p.name} className="mb-5 last:mb-0">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-[color:var(--tb-forest)]">{p.name}</span>
                  <span className="text-[color:var(--tb-gold)] font-semibold">{p.progress}%</span>
                </div>
                <div className="text-xs text-[color:var(--tb-charcoal)]/60 mt-0.5">{p.plot}</div>
                <div className="h-2 mt-2 rounded-full bg-[color:var(--tb-beige)]/40 overflow-hidden">
                  <div className="h-full tb-gradient" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
            ))}
            <Link to="/projects" className="text-sm text-[color:var(--tb-forest)] font-semibold hover:text-[color:var(--tb-gold)]">View all projects →</Link>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}
