"use client";
import { useState } from "react";
import { AdminPage } from "@/components/admin";
import { Icon } from "@/components/ui/Icon";
import { Btn, DataTable, Pill, Stat, TextInput, Toggle, toast } from "@/components/ui/primitives";

const PLANS = [["Starter", "₹0", "31,204", "—", "—", "n"], ["Growth", "₹699", "9,812", "$82.4K", "2.9%", "b"], ["Business", "₹1,499", "5,936", "$86.1K", "1.8%", ""], ["Premium", "₹3,499", "1,262", "$15.7K", "1.1%", "k"]];

export default function SubscriptionsAdmin() {
  const [sel, setSel] = useState("Business");
  const [limits, setLimits] = useState({ Websites: "5", "Products per site": "Unlimited", Storage: "10 GB", "AI credits / month": "1,000", "Custom domains": "5", "Team members": "5" });
  const [premium, setPremium] = useState(false);
  return (
    <AdminPage title="Subscription Management" sub="Plans, limits and subscribers" actions={<><Btn icon="tag">Coupons</Btn><Btn variant="pr" icon="plus">New Plan</Btn></>}>
      <div className="row g16 wrap"><Stat label="Monthly recurring revenue" value="$184.2K" note="↑ 11.3%" trend="up" /><Stat label="Paying customers" value="17,010" note="↑ 7.2%" trend="up" /><Stat label="Trial → paid" value="38%" note="↑ 3 pts" trend="up" /><Stat label="Monthly churn" value="2.1%" note="↓ 0.3 pts" trend="up" /></div>
      <div className="row g16 wrap" style={{ alignItems: "flex-start" }}>
        <div className="f1" style={{ minWidth: 520 }}>
          <DataTable head={["Plan", "Price", "Subscribers", "MRR", "Churn", ""]} rows={PLANS.map(([n, p, s, m, c, k]) => [
            <div key="n" className="row g10"><span className={`ic2 sm ${k}`}><Icon name="crown" size={14} /></span><b>{n}</b></div>, <span key="p">{p}<span className="xs mut"> /mo</span></span>, <b key="s">{s}</b>, m, c,
            <Btn key="e" size="sm" variant={sel === n ? "soft" : "default"} onClick={() => setSel(n)}>Edit limits</Btn>,
          ])} />
        </div>
        <div className="card sect col g8" style={{ width: 380 }}>
          <div className="row sb"><h2>{sel} plan limits</h2><Pill tone="p">{PLANS.find((p) => p[0] === sel)![2]} subscribers</Pill></div>
          {(Object.keys(limits) as (keyof typeof limits)[]).map((k) => (
            <div key={k} className="row sb" style={{ padding: "6px 0", borderBottom: "1px solid var(--line)" }}><span className="sm">{k}</span><TextInput value={limits[k]} onChange={(v) => setLimits((l) => ({ ...l, [k]: v }))} style={{ height: 30, width: 120 }} /></div>
          ))}
          <div className="row sb" style={{ padding: "8px 0" }}><span className="sm">Premium templates</span><Toggle on={premium} onChange={setPremium} /></div>
          <Btn variant="pr" style={{ justifyContent: "center" }} onClick={() => toast(`${sel} limits saved. Applied to all subscribers`)}>Save limits</Btn>
        </div>
      </div>
    </AdminPage>
  );
}
