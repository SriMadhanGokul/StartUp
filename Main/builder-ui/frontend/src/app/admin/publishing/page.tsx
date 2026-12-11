"use client";
import { useState } from "react";
import { AdminPage, SearchTable } from "@/components/admin";
import { Icon } from "@/components/ui/Icon";
import { Jewel, type JewelTone } from "@/components/ui/Jewel";
import { Btn, Pill, Stat, toast, type Tone } from "@/components/ui/primitives";

const SEED: { n: string; u: string; v: number; by: string; d: string; st: [string, Tone]; t: string; j: JewelTone }[] = [
  { n: "Ivy & Gold Jewellery", u: "ivyandgold.com", v: 24, by: "Priya Soni", d: "38s", st: ["Live", "ok"], t: "9:42 AM", j: "a" },
  { n: "Okafor Studio", u: "okaforstudio.co", v: 61, by: "Daniel Okafor", d: "—", st: ["Building", "blue"], t: "Just now", j: "c" },
  { n: "Noor Fashion", u: "noorfashion.ae", v: 18, by: "Aisha Rahman", d: "—", st: ["Queued", "gr"], t: "Just now", j: "d" },
  { n: "Harbour Bakes", u: "harbourbakes.lumora.site", v: 9, by: "Mei Lin Tan", d: "1m 12s", st: ["Failed", "err"], t: "9:20 AM", j: "f" },
  { n: "Ruiz Realty", u: "ruizrealty.lumora.site", v: 3, by: "Carlos Ruiz", d: "44s", st: ["Live", "ok"], t: "8:58 AM", j: "b" },
];

export default function PublishingAdmin() {
  const [rows, setRows] = useState(SEED);
  const [paused, setPaused] = useState(false);
  const failed = rows.filter((r) => r.st[0] === "Failed");
  const retry = () => { setRows((r) => r.map((x) => (x.st[0] === "Failed" ? { ...x, st: ["Live", "ok"], d: "41s" } : x))); toast("Failed builds retried"); };
  return (
    <AdminPage title="Publishing Management" sub="Website builds and deployments in real time" actions={<><Btn icon="clock" onClick={() => { setPaused((p) => !p); toast(paused ? "Publishing resumed" : "Publishing paused. Live sites stay online"); }}>{paused ? "Resume publishing" : "Pause publishing"}</Btn><Btn variant="pr" icon="refresh" disabled={!failed.length} onClick={retry}>Retry failed · {failed.length}</Btn></>}>
      <div className="row g16 wrap"><Stat label="Publishes today" value="4,218" note="↑ 9%" trend="up" /><Stat label="Success rate" value="99.2%" note="34 failed" /><Stat label="Avg build time" value="41s" note="↓ 6s" trend="up" /><Stat label="In queue now" value="12" note="Est. wait 20s" /><Stat label="CDN uptime (30d)" value="99.99%" note="All regions healthy" trend="up" /></div>
      {failed.map((f) => (
        <div key={f.u} className="card row g12" style={{ padding: "12px 16px", borderLeft: "4px solid var(--err)" }}>
          <span className="ic2 sm r"><Icon name="alert" size={14} /></span>
          <div className="f1"><div className="b sm">{f.n} failed to publish</div><div className="xs mut">Image “menu-hero.heic” could not be converted. The customer was told and their live site was not changed.</div></div>
          <Btn size="sm">View logs</Btn><Btn size="sm" variant="pr" onClick={retry}>Retry</Btn>
        </div>
      ))}
      <SearchTable rows={rows} total="4,218" placeholder="Search website" filters={["Status", "Region"]} match={(r) => r.n + r.u}
        head={["Website", "Version", "Published by", "Build time", "Status", "When", ""]}
        render={(r) => [<div key="w" className="row g10"><Jewel tone={r.j} style={{ width: 46, height: 32, borderRadius: 6 }} /><div><div className="b">{r.n}</div><div className="xs mut">{r.u}</div></div></div>, <span key="v" className="code">v{r.v}</span>, r.by, r.d, <Pill key="s" tone={r.st[1]} dot>{r.st[0]}</Pill>, <span key="t" className="mut">{r.t}</span>, <Btn key="l" size="sm">Logs</Btn>]} />
    </AdminPage>
  );
}
