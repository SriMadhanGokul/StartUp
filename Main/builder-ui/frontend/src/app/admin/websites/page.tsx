"use client";
import { useState } from "react";
import { AdminPage, SearchTable } from "@/components/admin";
import { Jewel, type JewelTone } from "@/components/ui/Jewel";
import { Btn, DropMenu, Pill, Stat, toast, type Tone } from "@/components/ui/primitives";

const SEED: { n: string; u: string; o: string; c: string; t: string; st: [string, Tone]; v: string; j: JewelTone }[] = [
  { n: "Ivy & Gold Jewellery", u: "ivyandgold.com", o: "Priya Soni", c: "Jewellery", t: "Maison", st: ["Live", "ok"], v: "12.4K", j: "a" },
  { n: "Okafor Studio", u: "okaforstudio.co", o: "Daniel Okafor", c: "Agency", t: "Orbit", st: ["Live", "ok"], v: "8.1K", j: "c" },
  { n: "Harbour Bakes", u: "harbourbakes.lumora.site", o: "Mei Lin Tan", c: "Restaurant", t: "Bistro", st: ["Live", "ok"], v: "3.6K", j: "f" },
  { n: "Ruiz Realty", u: "ruizrealty.lumora.site", o: "Carlos Ruiz", c: "Real Estate", t: "Haven", st: ["Draft", "warn"], v: "—", j: "b" },
  { n: "Noor Fashion", u: "noorfashion.ae", o: "Aisha Rahman", c: "Fashion", t: "Atelier", st: ["Live", "ok"], v: "6.9K", j: "d" },
  { n: "Mega Deals 4U", u: "deals4u.lumora.site", o: "Unknown Seller", c: "Ecommerce", t: "FreshCart", st: ["Flagged", "err"], v: "214", j: "e" },
];

export default function WebsitesAdmin() {
  const [rows, setRows] = useState(SEED);
  return (
    <AdminPage title="Website Management" sub="All websites built on Lumora" actions={<Btn icon="shield">Moderation queue · {rows.filter((r) => r.st[0] === "Flagged").length}</Btn>}>
      <div className="row g16 wrap"><Stat label="Total websites" value="34,610" note="↑ 5.1%" trend="up" /><Stat label="Live" value="21,906" note="63% of all" /><Stat label="Drafts" value="12,431" note="Avg 4 days to publish" /><Stat label="Flagged for review" value={String(rows.filter((r) => r.st[0] === "Flagged").length)} note="Needs action" trend="down" /></div>
      <SearchTable rows={rows} total="34,610" placeholder="Search website or domain" filters={["Status", "Category", "Template", "Plan"]} match={(r) => r.n + r.u}
        head={["Website", "Owner", "Category", "Template", "Status", "Visitors (30d)", ""]}
        render={(r) => [<div key="w" className="row g10"><Jewel tone={r.j} style={{ width: 46, height: 32, borderRadius: 6 }} /><div><div className="b">{r.n}</div><div className="xs mut">{r.u}</div></div></div>, r.o, r.c, r.t, <Pill key="s" tone={r.st[1]} dot>{r.st[0]}</Pill>, <b key="v">{r.v}</b>,
          <DropMenu key="m" trigger={(o) => <Btn size="sm" variant="ghost" iconOnly icon="moreh" tip="Actions" onClick={o} />} items={[
            { label: "Open website", icon: "ext", onClick: () => window.open("/preview", "_blank") },
            { label: "Transfer ownership", icon: "users", onClick: () => toast("Choose the new owner") },
            "divider",
            r.st[0] === "Flagged" ? { label: "Approve", icon: "check", onClick: () => setRows((x) => x.map((y) => (y.u === r.u ? { ...y, st: ["Live", "ok"] } : y))) } : { label: "Suspend website", icon: "x", danger: true, onClick: () => setRows((x) => x.map((y) => (y.u === r.u ? { ...y, st: ["Suspended", "err"] } : y))) },
          ]} />]} />
    </AdminPage>
  );
}
