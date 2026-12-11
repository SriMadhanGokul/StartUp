"use client";
import { useState } from "react";
import { AdminPage } from "@/components/admin";
import { Bars } from "@/components/charts";
import { Icon } from "@/components/ui/Icon";
import { Btn, DataTable, Stat, TextInput, Toggle, toast } from "@/components/ui/primitives";

const DAILY = [60, 66, 58, 72, 70, 80, 76, 68, 84, 82, 90, 88, 79, 94, 98, 92, 104, 100, 96, 108, 112, 106, 116, 110, 104, 118, 114, 110, 122, 126];

export default function AiUsageAdmin() {
  const [budget, setBudget] = useState("8,200");
  const [t, setT] = useState({ alert: true, pause: true, safety: true });
  const spent = 6412, b = +budget.replace(/\D/g, "") || 1;
  return (
    <AdminPage title="AI Usage & Cost" sub="Requests, tokens and spend across every AI feature" actions={<Btn icon="download" onClick={() => toast("Report downloading…")}>Download report</Btn>}>
      <div className="row g16 wrap"><Stat label="AI requests (30d)" value="1.06M" note="↑ 14%" trend="up" /><Stat label="Tokens used" value="3.8B" note="↑ 12%" /><Stat label="AI cost (30d)" value="$6,412" note={`${Math.round((spent / b) * 100)}% of $${budget} budget`} /><Stat label="Cost per paying user" value="$0.38" note="↓ $0.04" trend="up" /><Stat label="Suggestions applied" value="64%" note="Users accepted AI output" /></div>
      <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
        <div className="card sect f1" style={{ minWidth: 480 }}>
          <div className="row sb"><h2>Daily AI cost</h2><div className="row g12 xs mut"><span className="row g4"><i style={{ width: 9, height: 9, borderRadius: 3, background: "#7C3AED", display: "inline-block" }} />Writing</span><span className="row g4"><i style={{ width: 9, height: 9, borderRadius: 3, background: "#C4B5FD", display: "inline-block" }} />Other features</span></div></div>
          <Bars data={DAILY} data2={DAILY.map((v) => v * 0.45)} budget={136} />
        </div>
        <div className="card sect col g10" style={{ width: 360 }}>
          <h2>Budget &amp; safety</h2>
          <div className="row sb sm"><span>Monthly budget ($)</span><TextInput value={budget} onChange={setBudget} style={{ height: 30, width: 110 }} /></div>
          <div className="pbar"><div style={{ width: `${Math.min(100, (spent / b) * 100)}%`, background: spent / b > 0.8 ? "#F59E0B" : undefined }} /></div>
          {([["alert", "Alert at 80% of budget", "Email the finance team"], ["pause", "Pause free-plan AI at 100%", "Paid plans keep working"], ["safety", "Content safety filter", "Blocks unsafe generated text"]] as const).map(([k, a, d]) => (
            <div key={k} className="lrow"><div className="f1"><div className="sm b">{a}</div><div className="xs mut">{d}</div></div><Toggle on={t[k]} onChange={(v) => setT((x) => ({ ...x, [k]: v }))} label={a} /></div>
          ))}
          <div className="row g8 xs" style={{ padding: "9px 10px", borderRadius: 10, background: "var(--warnbg)", color: "#92400E" }}><Icon name="alert" size={14} />Projected to reach budget on 26 Nov</div>
        </div>
      </div>
      <DataTable head={["Feature", "Model", "Requests", "Tokens", "Cost", "Avg cost / request"]} rows={[
        ["Page content writing", "claude-sonnet-5-5", "412K", "1.9B", "$2,840", "$0.0069"], ["Product descriptions", "claude-sonnet-5-5", "286K", "0.9B", "$1,620", "$0.0057"],
        ["SEO improvements", "claude-haiku-5-5", "198K", "0.5B", "$980", "$0.0049"], ["Translation", "claude-sonnet-5-5", "71K", "0.4B", "$612", "$0.0086"], ["Image suggestions", "claude-haiku-5-5", "94K", "0.1B", "$360", "$0.0038"],
      ].map(([f, m, r, tk, c, a]) => [<b key="f">{f}</b>, <span key="m" className="code">{m}</span>, r, tk, <b key="c">{c}</b>, <span key="a" className="mut">{a}</span>])} />
    </AdminPage>
  );
}
