"use client";
import Link from "next/link";
import { useState } from "react";
import { AdminPage } from "@/components/admin";
import { Bars } from "@/components/charts";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { DataTable, Pill, Seg, Stat } from "@/components/ui/primitives";

const SIGNUPS = [62, 70, 58, 80, 76, 90, 84, 72, 95, 88, 102, 96, 86, 108, 112, 98, 118, 110, 104, 122, 128, 116, 132, 126, 120, 138, 134, 128, 142, 146];

export default function AdminDashboard() {
  const [range, setRange] = useState("30");
  return (
    <AdminPage title="Platform overview" sub="All workspaces · updated 1 min ago" actions={<Seg value={range} onChange={setRange} options={[{ value: "1", label: "Today" }, { value: "30", label: "30 days" }, { value: "90", label: "Quarter" }]} />}>
      <div className="row g16 wrap">
        <Stat label="Total users" value="48,214" note="↑ 6.8% · +3,072 this month" trend="up" icon="users" />
        <Stat label="Live websites" value="21,906" note="↑ 4.1% · 1,284 this week" trend="up" icon="globe" />
        <Stat label="Monthly revenue" value="$184.2K" note="↑ 11.3% MRR" trend="up" icon="dollar" />
        <div className="card kpi f1"><div className="row sb sm mut">AI cost (30d)<Icon name="cpu" size={15} /></div><div className="v">$6,412</div><span className="xs" style={{ color: "var(--warn)", fontWeight: 600 }}>78% of budget</span></div>
        <Stat label="Open tickets" value="12" note="Avg first reply 38 min" icon="ticket" />
      </div>
      <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
        <div className="card sect f1" style={{ flex: 1.6, minWidth: 480 }}>
          <div className="row sb"><div><h2>Sign-ups &amp; publishes</h2><div className="xs mut">Daily, last 30 days</div></div><div className="row g12 xs mut"><span className="row g4"><i style={{ width: 8, height: 8, borderRadius: 2, background: "#7C3AED", display: "inline-block" }} />New sign-ups</span><span className="row g4"><i style={{ width: 8, height: 8, borderRadius: 2, background: "#C4B5FD", display: "inline-block" }} />Websites published</span></div></div>
          <Bars data={SIGNUPS} data2={SIGNUPS.map((v) => v * 0.55)} />
        </div>
        <div className="card sect" style={{ width: 360 }}>
          <div className="row sb" style={{ marginBottom: 10 }}><h2>AI usage by feature</h2><Link href="/admin/ai-usage" className="xs b" style={{ color: "var(--p6)" }}>Details</Link></div>
          {[["Page content writing", "$2,840", 88, "#7C3AED"], ["Product descriptions", "$1,620", 52, "#8B5CF6"], ["SEO improvements", "$980", 32, "#A78BFA"], ["Translation", "$612", 20, "#C4B5FD"], ["Image suggestions", "$360", 12, "#DDD6FE"]].map(([a, b, c, d]) => (
            <div key={a as string} style={{ marginBottom: 10 }}><div className="row sb sm"><span>{a}</span><b>{b}</b></div><div className="pbar" style={{ marginTop: 5 }}><div style={{ width: `${c}%`, background: d as string }} /></div></div>
          ))}
          <div className="row g8 xs" style={{ marginTop: 6, padding: "9px 10px", borderRadius: 10, background: "var(--warnbg)", color: "#92400E" }}><Icon name="alert" size={14} />Projected to reach monthly budget on 26 Nov</div>
        </div>
      </div>
      <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
        <div className="f1" style={{ flex: 1.6, minWidth: 480 }}>
          <DataTable toolbar={<div className="row sb" style={{ padding: "14px 16px 10px" }}><h2>Templates</h2><Link href="/admin/templates" className="btn sm pr"><Icon name="plus" size={13} />Add Template</Link></div>} head={["Template", "Category", "Plan", "Websites", "Status"]} rows={[
            [<div key="t" className="row g10"><Jewel tone="a" style={{ width: 46, height: 32, borderRadius: 6 }} /><div><div className="b">Maison</div><div className="xs mut">10 pages · v2.4</div></div></div>, "Jewellery", <Pill key="p">Free</Pill>, <b key="w">3,412</b>, <Pill key="s" tone="ok" dot>Live</Pill>],
            [<div key="t" className="row g10"><div className="tm" style={{ background: "linear-gradient(135deg,#1F2937,#4B5563)" }} /><div><div className="b">Bistro</div><div className="xs mut">8 pages · v1.9</div></div></div>, "Restaurant", <Pill key="p" tone="p">Premium</Pill>, <b key="w">2,108</b>, <Pill key="s" tone="ok" dot>Live</Pill>],
            [<div key="t" className="row g10"><div className="tm" style={{ background: "linear-gradient(135deg,#DCFCE7,#86EFAC)" }} /><div><div className="b">FreshCart</div><div className="xs mut">9 pages · v1.0</div></div></div>, "Grocery", <Pill key="p">Free</Pill>, "—", <Pill key="s" tone="warn" dot>In review</Pill>],
          ]} />
        </div>
        <div className="card" style={{ width: 360, padding: "14px 16px" }}>
          <div className="row sb" style={{ marginBottom: 6 }}><h2>Needs attention</h2><Pill tone="err">5</Pill></div>
          {([["ticket", "#DC2626", "Urgent: Payment failed after upgrade", "#T-2291 · Rahul M. · 12 min ago", "/admin/tickets"], ["lock", "#D97706", "SSL renewal failed for 3 domains", "Publishing · auto-retry in 20 min", "/admin/domains"], ["shield", "#D97706", "2 websites flagged for review", "Content moderation queue", "/admin/websites"]] as const).map(([ic, c, t, d, h]) => (
            <Link key={t} href={h} className="lrow" style={{ alignItems: "flex-start" }}><Icon name={ic} size={15} color={c} /><div className="f1"><div className="sm b">{t}</div><div className="xs mut">{d}</div></div></Link>
          ))}
        </div>
      </div>
    </AdminPage>
  );
}
