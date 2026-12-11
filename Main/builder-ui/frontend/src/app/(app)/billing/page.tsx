"use client";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Icon } from "@/components/ui/Icon";
import { Btn, ConfirmDialog, DataTable, Pill, Seg, toast } from "@/components/ui/primitives";

const PLANS = [
  { id: "starter", name: "Starter", m: 0, desc: "For trying things out", f: ["1 website on lumora.site", "10 products", "50 AI credits"] },
  { id: "growth", name: "Growth", m: 699, desc: "For small shops", f: ["2 websites + custom domain", "200 products", "300 AI credits"] },
  { id: "business", name: "Business", m: 1499, desc: "For growing brands", f: ["5 websites + free domain", "Unlimited products", "1,000 AI credits"] },
  { id: "premium", name: "Premium", m: 3499, desc: "For multi-store businesses", f: ["Unlimited websites", "Premium templates", "5,000 AI credits + priority help"] },
];

export default function BillingPage() {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("yearly");
  const [current, setCurrent] = useState("business");
  const [cancel, setCancel] = useState(false);
  const price = (m: number) => (cycle === "yearly" ? Math.round(m * 0.8) : m);
  return (
    <>
      <TopBar title="Subscription & Billing" />
      <div className="content col g16">
        <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
          <div className="card sect row g20 f1" style={{ minWidth: 420 }}>
            <span className="ic2" style={{ width: 52, height: 52, borderRadius: 14, background: "var(--p)", color: "#fff" }}><Icon name="crown" size={24} /></span>
            <div className="f1"><div className="row g8"><h2 style={{ fontSize: 17 }}>{PLANS.find((p) => p.id === current)!.name} plan</h2><Pill tone="ok">Active</Pill></div><div className="sm mut" style={{ marginTop: 4 }}>₹{PLANS.find((p) => p.id === current)!.m.toLocaleString("en-IN")} / month · billed yearly · renews 14 Sep 2027</div></div>
            <Btn onClick={() => setCancel(true)}>Cancel plan</Btn>
          </div>
          <div className="card sect" style={{ width: 420 }}>
            <div className="b sm" style={{ marginBottom: 10 }}>This month’s usage</div>
            {[["Websites", "3 of 5", 60, ""], ["Storage", "3.2 of 10 GB", 32, ""], ["AI writing credits", "740 of 1,000", 74, "#F59E0B"]].map(([l, v, p, c]) => (
              <div key={l as string} style={{ marginBottom: 10 }}><div className="row sb xs"><span>{l}</span><b>{v}</b></div><div className="pbar" style={{ marginTop: 5 }}><div style={{ width: `${p}%`, background: (c as string) || undefined }} /></div></div>
            ))}
          </div>
        </div>
        <div className="row sb"><h2>Plans</h2><Seg value={cycle} onChange={setCycle} options={[{ value: "monthly", label: "Monthly" }, { value: "yearly", label: <>Yearly <Pill small tone="ok">Save 20%</Pill></> }]} /></div>
        <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
          {PLANS.map((p) => {
            const dark = p.id === "premium", on = p.id === current;
            const idx = PLANS.findIndex((x) => x.id === current), mine = PLANS.indexOf(p);
            return (
              <div key={p.id} className="card col g8 f1" style={{ padding: 16, minWidth: 220, position: "relative", boxShadow: on ? "0 0 0 2px var(--p),var(--sh2)" : undefined, ...(dark ? { background: "#16122B", color: "#fff", borderColor: "#16122B" } : {}) }}>
                {on && <span style={{ position: "absolute", top: 14, right: 14 }}><Pill tone="p">Current plan</Pill></span>}
                <div className="b">{p.name}</div>
                <div><span style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-.03em" }}>₹{price(p.m).toLocaleString("en-IN")}</span> <span className="xs" style={{ color: dark ? "#B9B4D0" : "var(--mut)" }}>/ month</span></div>
                <div className="xs" style={{ color: dark ? "#B9B4D0" : "var(--mut)" }}>{p.desc}</div>
                <div className="divider" style={dark ? { background: "#2E2850" } : undefined} />
                {p.f.map((f) => <div key={f} className="row g6 sm"><Icon name="check" size={13} color={dark ? "#A78BFA" : "#16A34A"} />{f}</div>)}
                <div className="f1" />
                {on ? <Btn variant="soft" style={{ justifyContent: "center" }}>Your plan</Btn>
                  : <Btn variant={mine > idx ? "pr" : "default"} style={{ justifyContent: "center" }} onClick={() => { setCurrent(p.id); toast(`Switched to ${p.name}. Your limits are updated`); }}>{mine > idx ? "Upgrade" : "Downgrade"}</Btn>}
              </div>
            );
          })}
        </div>
        <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
          <div className="card sect" style={{ width: 380 }}>
            <div className="row sb" style={{ marginBottom: 10 }}><h2>Payment method</h2><button className="xs b" style={{ color: "var(--p6)", background: "none", border: "none" }}>Change</button></div>
            <div className="row g12" style={{ padding: 12, border: "1px solid var(--line)", borderRadius: 12 }}><div style={{ width: 44, height: 30, borderRadius: 6, background: "linear-gradient(135deg,#1E3A8A,#2563EB)", color: "#fff", fontSize: 9, fontWeight: 800, display: "grid", placeItems: "center" }}>VISA</div><div className="f1"><div className="b sm">Visa ending 4821</div><div className="xs mut">Expires 08/28</div></div><Pill tone="ok">Default</Pill></div>
          </div>
          <div className="f1" style={{ minWidth: 420 }}>
            <DataTable toolbar={<div className="row sb" style={{ padding: "12px 16px" }}><h2>Invoices</h2><span className="xs b" style={{ color: "var(--p6)" }}>See all</span></div>} head={["Invoice", "Date", "For", "Amount", "Status", ""]} rows={[
              [<b key="i">INV-2026-0914</b>, "14 Sep 2026", "Business plan · yearly", <b key="a">₹17,988</b>, <Pill key="s" tone="ok">Paid</Pill>, <button key="d" className="row g4 xs b" style={{ color: "var(--p6)", background: "none", border: "none" }}><Icon name="download" size={13} />PDF</button>],
              [<b key="i">INV-2026-0802</b>, "2 Aug 2026", "Domain · ivyandgold.com", <b key="a">₹899</b>, <Pill key="s" tone="ok">Paid</Pill>, <button key="d" className="row g4 xs b" style={{ color: "var(--p6)", background: "none", border: "none" }}><Icon name="download" size={13} />PDF</button>],
            ]} />
          </div>
        </div>
      </div>
      <ConfirmDialog open={cancel} title="Cancel your Business plan?" desc="Your websites stay online until 14 Sep 2027. After that they move to the free Starter plan and extra websites go offline." confirmLabel="Cancel plan" onConfirm={() => toast("Your plan will end on 14 Sep 2027")} onClose={() => setCancel(false)} />
    </>
  );
}
