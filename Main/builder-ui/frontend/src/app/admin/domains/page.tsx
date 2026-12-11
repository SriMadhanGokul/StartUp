"use client";
import { AdminPage, SearchTable } from "@/components/admin";
import { Btn, DropMenu, Pill, Stat, toast, type Tone } from "@/components/ui/primitives";

const ROWS: { d: string; w: string; r: string; dns: [string, Tone]; ssl: [string, Tone]; e: string }[] = [
  { d: "ivyandgold.com", w: "Ivy & Gold Jewellery", r: "Lumora", dns: ["Connected", "ok"], ssl: ["Active", "ok"], e: "14 Sep 2027" },
  { d: "www.ivyandgold.in", w: "Ivy & Gold Jewellery", r: "GoDaddy", dns: ["Waiting for CNAME", "warn"], ssl: ["Pending", "gr"], e: "—" },
  { d: "okaforstudio.co", w: "Okafor Studio", r: "Namecheap", dns: ["Connected", "ok"], ssl: ["Renewal failed", "err"], e: "Retry in 20 min" },
  { d: "noorfashion.ae", w: "Noor Fashion", r: "Lumora", dns: ["Connected", "ok"], ssl: ["Active", "ok"], e: "2 Feb 2027" },
  { d: "ruizrealty.mx", w: "Ruiz Realty", r: "Google Domains", dns: ["Wrong A record", "err"], ssl: ["Pending", "gr"], e: "—" },
  { d: "harbourbakes.sg", w: "Harbour Bakes", r: "Lumora", dns: ["Connected", "ok"], ssl: ["Expires in 9 days", "warn"], e: "Auto-renew on" },
];

export default function DomainsAdmin() {
  return (
    <AdminPage title="Domain Management" sub="Custom domains, DNS and SSL certificates" actions={<Btn icon="settings">Registrar settings</Btn>}>
      <div className="row g16 wrap"><Stat label="Custom domains" value="14,872" note="↑ 612 this month" trend="up" /><Stat label="Bought on Lumora" value="6,104" note="41% of domains" /><Stat label="Waiting for DNS" value="318" note="Avg 6 h to connect" /><Stat label="SSL issues" value="3" note="Auto-retry running" trend="down" /></div>
      <SearchTable rows={ROWS} total="14,872" placeholder="Search domain" filters={["DNS status", "SSL status", "Registrar"]} match={(r) => r.d + r.w}
        head={["Domain", "Website", "Registrar", "DNS", "SSL", "Expires / next step", ""]}
        render={(r) => [<b key="d">{r.d}</b>, r.w, r.r, <Pill key="n" tone={r.dns[1]}>{r.dns[0]}</Pill>, <Pill key="s" tone={r.ssl[1]}>{r.ssl[0]}</Pill>, <span key="e" className="mut">{r.e}</span>,
          <DropMenu key="m" trigger={(o) => <Btn size="sm" variant="ghost" iconOnly icon="moreh" tip="Actions" onClick={o} />} items={[{ label: "Re-check DNS", icon: "refresh", onClick: () => toast(`Checking ${r.d}…`) }, { label: "Re-issue SSL", icon: "lock", onClick: () => toast("SSL certificate requested") }]} />]} />
    </AdminPage>
  );
}
