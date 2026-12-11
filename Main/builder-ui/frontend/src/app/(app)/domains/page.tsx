"use client";
import Link from "next/link";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Icon } from "@/components/ui/Icon";
import { Btn, DataTable, PageHead, Pill, TextInput, toast } from "@/components/ui/primitives";

export default function DomainsPage() {
  const [q, setQ] = useState("ivygoldbridal");
  const [searched, setSearched] = useState("ivygoldbridal");
  const results = [
    { d: `${searched}.com`, price: "₹899/yr", ok: true, best: true },
    { d: `${searched}.in`, price: "₹599/yr", ok: true },
    { d: `${searched.replace("bridal", "")}.com`, price: "", ok: false },
  ];
  return (
    <>
      <TopBar title="Domains" />
      <div className="content col g16">
        <PageHead title="Domains" sub="Your website’s address on the internet, like ivyandgold.com" actions={<><Link href="/publishing" className="btn"><Icon name="link" size={14} />Connect a domain I own</Link></>} />
        <div className="card" style={{ padding: "18px 20px", background: "linear-gradient(120deg,#fff 40%,#F5F0FF)" }}>
          <div className="b md">Find the perfect address</div><div className="xs mut" style={{ margin: "3px 0 12px" }}>Prices include a free secure certificate (SSL) and privacy protection.</div>
          <form className="row g8" onSubmit={(e) => { e.preventDefault(); setSearched(q.toLowerCase().replace(/[^a-z0-9-]/g, "")); }}>
            <TextInput icon="globe" value={q} onChange={setQ} className="f1" style={{ height: 44, fontSize: 14 }} />
            <button type="submit" className="btn pr" style={{ height: 44, padding: "0 22px" }}>Search</button>
          </form>
          <div className="row g10 wrap" style={{ marginTop: 12 }}>
            {results.map((r) => (
              <div key={r.d} className="row g10 f1" style={{ minWidth: 260, padding: "10px 12px", border: r.best ? "1.5px solid var(--ok)" : "1px solid var(--line)", borderRadius: 12, background: "#fff", opacity: r.ok ? 1 : 0.6 }}>
                <Icon name={r.ok ? "checkc" : "x"} size={17} color={r.ok ? "#16A34A" : "#DC2626"} />
                <div className="f1"><div className="b">{r.d}</div><div className="xs" style={{ color: r.best ? "var(--ok)" : "var(--mut)", fontWeight: r.best ? 600 : 400 }}>{r.ok ? (r.best ? "Available · Best choice" : "Available") : "Already taken"}</div></div>
                {r.ok && <><b>{r.price}</b><Btn size="sm" variant={r.best ? "pr" : "default"} onClick={() => toast(`${r.d} added to your cart`)}>Add</Btn></>}
              </div>
            ))}
          </div>
        </div>
        <DataTable toolbar={<div className="row sb" style={{ padding: "14px 16px" }}><h2>Your domains</h2><span className="xs mut">3 domains</span></div>}
          head={["Domain", "Connected to", "Status", "Secure (SSL)", "Renews", ""]}
          rows={[
            [<div key="d" className="row g10"><span className="ic2 sm"><Icon name="globe" size={14} /></span><div><div className="b row g6">ivyandgold.com <Pill small tone="p">Main</Pill></div><div className="xs mut">Bought on Lumora</div></div></div>, "Ivy & Gold Jewellery", <Pill key="s" tone="ok" icon="check">Connected</Pill>, <Pill key="l" tone="ok" icon="lock">Active</Pill>, <span key="r">14 Sep 2027 <span className="xs mut">· auto-renew on</span></span>, <Btn key="m" size="sm">Manage</Btn>],
            [<div key="d" className="row g10"><span className="ic2 sm n"><Icon name="link" size={14} /></span><div><div className="b">www.ivyandgold.in</div><div className="xs mut">Connected from GoDaddy</div></div></div>, "Redirects to ivyandgold.com", <Pill key="s" tone="warn" icon="clock">Verifying</Pill>, <Pill key="l">Pending</Pill>, <span key="r" className="mut">Managed by GoDaddy</span>, <Link key="m" href="/publishing" className="btn sm soft">Finish setup</Link>],
            [<div key="d" className="row g10"><span className="ic2 sm n"><Icon name="globe" size={14} /></span><div><div className="b">popup.ivyandgold.com</div><div className="xs mut">Sub-address</div></div></div>, "Ivy & Gold Pop-up", <Pill key="s" tone="ok" icon="check">Connected</Pill>, <Pill key="l" tone="ok" icon="lock">Active</Pill>, <span key="r" className="mut">With main domain</span>, <Btn key="m" size="sm">Manage</Btn>],
          ]} />
      </div>
    </>
  );
}
