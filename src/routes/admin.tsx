import { createFileRoute } from "@tanstack/react-router";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { LayoutDashboard, Users, Wallet, FileText, Bell, Layers, ShieldAlert, BarChart3, Download, ArrowUpRight, ArrowDownRight, CheckCircle2, X } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin")({ component: AdminDashboard });

const nav = [
  { to: "/admin", label: "Overview", icon: <LayoutDashboard size={18} /> },
  { to: "/admin", label: "Members", icon: <Users size={18} /> },
  { to: "/admin", label: "Contributions", icon: <Wallet size={18} /> },
  { to: "/admin", label: "Projects", icon: <Layers size={18} /> },
  { to: "/admin", label: "Announcements", icon: <Bell size={18} /> },
  { to: "/admin", label: "Documents", icon: <FileText size={18} /> },
  { to: "/admin", label: "Audit Trail", icon: <ShieldAlert size={18} /> },
  { to: "/admin", label: "Reports", icon: <BarChart3 size={18} /> },
];

const members = [
  { name: "Wanjiru Kamau", role: "Member", joined: "Mar 2022", status: "Active", balance: 0 },
  { name: "Otieno Mwangi", role: "Member", joined: "Jul 2022", status: "Active", balance: 2000 },
  { name: "Aisha Noor", role: "Committee", joined: "Jan 2022", status: "Active", balance: 0 },
  { name: "Daniel Kiprop", role: "Treasurer", joined: "Jan 2022", status: "Active", balance: 0 },
  { name: "Grace Achieng", role: "Secretary", joined: "Jan 2022", status: "Active", balance: 0 },
  { name: "Samuel Odhiambo", role: "Member", joined: "Sep 2023", status: "Arrears", balance: 6000 },
];

const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May"];
const collections = [420, 460, 480, 472, 496, 488]; // in K KSh

function AnnouncementModal({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    setSent(true);
    setTimeout(onClose, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="tb-gradient p-5 text-[color:var(--tb-ivory)] flex items-center justify-between">
          <div className="font-display text-xl">New Announcement</div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/10 text-[color:var(--tb-ivory)]/70"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70 mb-1.5 block">Title</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[color:var(--tb-beige)]/20 border border-[color:var(--tb-beige)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40 text-sm"
              placeholder="e.g. Q1 General Meeting"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/70 mb-1.5 block">Message</label>
            <textarea
              value={body}
              onChange={e => setBody(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-[color:var(--tb-beige)]/20 border border-[color:var(--tb-beige)]/60 focus:outline-none focus:ring-2 focus:ring-[color:var(--tb-gold)]/40 text-sm resize-none"
              placeholder="Enter announcement details..."
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!title || !body || sent}
            className="w-full py-3 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] font-semibold disabled:opacity-50 hover:-translate-y-0.5 transition shadow flex items-center justify-center gap-2"
          >
            {sent ? <><CheckCircle2 size={16} /> Sent to all members!</> : "Send Announcement"}
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const max = Math.max(...collections);
  const [announcementOpen, setAnnouncementOpen] = useState(false);
  const [exportDone, setExportDone] = useState(false);
  const [viewedMembers, setViewedMembers] = useState<string[]>([]);

  const handleExport = () => {
    setExportDone(true);
    setTimeout(() => setExportDone(false), 2000);
  };

  return (
    <>
      {announcementOpen && <AnnouncementModal onClose={() => setAnnouncementOpen(false)} />}
    <DashboardLayout role="Admin" name="James Mwangi" nav={nav}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs tracking-[0.3em] uppercase text-[color:var(--tb-gold)] font-semibold">Admin Overview</div>
          <h1 className="font-display text-4xl text-[color:var(--tb-forest)] mt-1">Community at a glance</h1>
          <p className="text-[color:var(--tb-charcoal)]/70 mt-1">Live snapshot of membership, finances and project status.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExport}
            className={`px-4 py-2.5 rounded-full border text-sm font-medium transition ${exportDone ? "bg-[color:var(--tb-gold)]/20 border-[color:var(--tb-gold)] text-[color:var(--tb-forest)]" : "bg-white border-[color:var(--tb-beige)] text-[color:var(--tb-forest)] hover:bg-[color:var(--tb-beige)]/30"}`}
          >
            <Download size={14} className="inline mr-1.5" />{exportDone ? "Exported ✓" : "Export Excel"}
          </button>
          <button
            onClick={() => setAnnouncementOpen(true)}
            className="px-4 py-2.5 rounded-full bg-[color:var(--tb-forest)] text-[color:var(--tb-ivory)] text-sm font-semibold hover:-translate-y-0.5 transition shadow"
          >
            + New Announcement
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
          { label: "Total Members", value: "248", delta: "+6", up: true, icon: <Users /> },
          { label: "May Collections", value: "KSh 488K", delta: "+2.4%", up: true, icon: <Wallet /> },
          { label: "Outstanding Balances", value: "KSh 38K", delta: "-12%", up: false, icon: <ShieldAlert /> },
          { label: "Active Projects", value: "3", delta: "Phase 2 · 78%", up: true, icon: <Layers /> },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-6 border border-[color:var(--tb-beige)]/60 tb-shadow">
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-xl tb-gradient text-[color:var(--tb-gold)] grid place-items-center">{s.icon}</div>
              <div className={`flex items-center gap-1 text-xs font-semibold ${s.up ? "text-emerald-700" : "text-rose-700"}`}>
                {s.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {s.delta}
              </div>
            </div>
            <div className="text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/60 mt-4">{s.label}</div>
            <div className="font-display text-3xl text-[color:var(--tb-forest)] mt-1">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-[color:var(--tb-beige)]/60 tb-shadow">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-xl text-[color:var(--tb-forest)]">Monthly Collections</h3>
              <p className="text-xs text-[color:var(--tb-charcoal)]/60 mt-1">KSh thousands · last 6 months</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-3 h-3 rounded-sm bg-[color:var(--tb-forest)]" /> Collected
              <span className="w-3 h-3 rounded-sm bg-[color:var(--tb-gold)] ml-3" /> Target
            </div>
          </div>
          <div className="flex items-end gap-5 h-64">
            {collections.map((v, i) => (
              <div key={months[i]} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex items-end gap-1 h-full">
                  <div className="flex-1 rounded-t-lg tb-gradient relative" style={{ height: `${(v / max) * 100}%` }}>
                    <span className="absolute -top-6 inset-x-0 text-center text-xs font-semibold text-[color:var(--tb-forest)]">{v}K</span>
                  </div>
                  <div className="flex-1 rounded-t-lg bg-[color:var(--tb-gold)]/40" style={{ height: `${(496 / max) * 100}%` }} />
                </div>
                <div className="text-xs text-[color:var(--tb-charcoal)]/70 font-medium">{months[i]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity */}
        <div className="bg-white rounded-2xl p-6 border border-[color:var(--tb-beige)]/60 tb-shadow">
          <h3 className="font-display text-xl text-[color:var(--tb-forest)] mb-5">Recent Activity</h3>
          <ol className="relative border-l-2 border-[color:var(--tb-gold)]/30 ml-2 space-y-5">
            {[
              { t: "M-Pesa payment received", who: "Otieno M. · KSh 2,000", time: "5 min ago" },
              { t: "New member application", who: "Brian K.", time: "2 hours ago" },
              { t: "Phase 2 progress updated", who: "Samuel O.", time: "Yesterday" },
              { t: "May statement generated", who: "System", time: "2 days ago" },
              { t: "Document uploaded — Survey Report", who: "Faith W.", time: "3 days ago" },
            ].map((a, i) => (
              <li key={i} className="pl-5 relative">
                <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[color:var(--tb-gold)]" />
                <div className="text-sm font-semibold text-[color:var(--tb-forest)]">{a.t}</div>
                <div className="text-xs text-[color:var(--tb-charcoal)]/70">{a.who}</div>
                <div className="text-[10px] uppercase tracking-widest text-[color:var(--tb-charcoal)]/50 mt-0.5">{a.time}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Members table */}
      <div className="mt-6 bg-white rounded-2xl border border-[color:var(--tb-beige)]/60 tb-shadow overflow-hidden">
        <div className="p-6 flex items-center justify-between border-b border-[color:var(--tb-beige)]/50">
          <div>
            <h3 className="font-display text-xl text-[color:var(--tb-forest)]">Member Management</h3>
            <p className="text-xs text-[color:var(--tb-charcoal)]/60 mt-1">Quick view of recent activity</p>
          </div>
          <button className="text-sm text-[color:var(--tb-forest)] font-semibold hover:text-[color:var(--tb-gold)]">View all →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-widest text-[color:var(--tb-charcoal)]/60 bg-[color:var(--tb-beige)]/20">
                <th className="px-6 py-3">Member</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Joined</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Balance</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.name} className="border-t border-[color:var(--tb-beige)]/40 hover:bg-[color:var(--tb-beige)]/10">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full tb-gradient text-[color:var(--tb-gold)] grid place-items-center text-xs font-semibold">
                        {m.name.split(" ").map((s) => s[0]).join("")}
                      </div>
                      <span className="font-medium text-[color:var(--tb-forest)]">{m.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[color:var(--tb-charcoal)]/80">{m.role}</td>
                  <td className="px-6 py-4 text-[color:var(--tb-charcoal)]/80">{m.joined}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex text-xs px-2.5 py-1 rounded-full font-semibold ${m.status === "Active" ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>
                      {m.status}
                    </span>
                  </td>
                  <td className={`px-6 py-4 font-semibold ${m.balance > 0 ? "text-rose-700" : "text-[color:var(--tb-forest)]"}`}>
                    KSh {m.balance.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setViewedMembers(prev => prev.includes(m.name) ? prev : [...prev, m.name])}
                      className={`text-xs px-3 py-1.5 rounded-full border transition ${viewedMembers.includes(m.name) ? "border-[color:var(--tb-gold)] text-[color:var(--tb-forest)] bg-[color:var(--tb-gold)]/10" : "border-[color:var(--tb-beige)] hover:bg-[color:var(--tb-beige)]/30"}`}
                    >
                      {viewedMembers.includes(m.name) ? "Viewed ✓" : "View"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
    </>
  );
}
