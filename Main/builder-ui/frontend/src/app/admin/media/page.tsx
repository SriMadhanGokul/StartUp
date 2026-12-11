"use client";
import { useState } from "react";
import { AdminPage, SearchTable } from "@/components/admin";
import { Jewel, type JewelTone } from "@/components/ui/Jewel";
import { Btn, DropMenu, Pill, Stat, toast, type Tone } from "@/components/ui/primitives";

const SEED: { n: string; w: string; t: string; s: string; d: string; st: [string, Tone]; j: JewelTone }[] = [
  { n: "hero-video-final.mp4", w: "Okafor Studio", t: "Video", s: "184 MB", d: "Today", st: ["Large file", "warn"], j: "c" },
  { n: "product-shoot-raw.tif", w: "Noor Fashion", t: "Image", s: "96 MB", d: "Yesterday", st: ["Not optimised", "warn"], j: "d" },
  { n: "banner-sale.jpg", w: "Mega Deals 4U", t: "Image", s: "2.1 MB", d: "2 days ago", st: ["Flagged: copyright", "err"], j: "e" },
  { n: "aria-solitaire-01.jpg", w: "Ivy & Gold Jewellery", t: "Image", s: "1.2 MB", d: "3 Nov", st: ["OK", "ok"], j: "a" },
  { n: "menu-autumn.pdf", w: "Harbour Bakes", t: "Document", s: "4.8 MB", d: "1 Nov", st: ["OK", "ok"], j: "f" },
];

export default function MediaAdmin() {
  const [rows, setRows] = useState(SEED);
  return (
    <AdminPage title="Media Management" sub="Storage and files across all websites" actions={<Btn icon="settings">Storage rules</Btn>}>
      <div className="row g16 wrap"><Stat label="Total storage" value="38.6 TB" note="↑ 2.4 TB this month" /><Stat label="Files" value="9.2M" note="↑ 412K" trend="up" /><Stat label="Saved by auto-compression" value="61%" note="≈ 23 TB saved" trend="up" /><Stat label="Flagged files" value={String(rows.filter((r) => r.st[1] === "err").length + 13)} note="Needs review" trend="down" /></div>
      <div className="row g16 wrap" style={{ alignItems: "flex-start" }}>
        <div className="card sect" style={{ width: 330 }}>
          <h2 style={{ marginBottom: 12 }}>Storage by type</h2>
          {[["Images", "24.1 TB", 62, "#7C3AED"], ["Videos", "11.8 TB", 31, "#2563EB"], ["Documents", "1.9 TB", 5, "#D97706"], ["Other", "0.8 TB", 2, "#9A97AE"]].map(([a, b, c, d]) => (
            <div key={a as string} style={{ marginBottom: 10 }}><div className="row sb sm"><span>{a}</span><b>{b}</b></div><div className="pbar" style={{ marginTop: 5 }}><div style={{ width: `${c}%`, background: d as string }} /></div></div>
          ))}
        </div>
        <div className="f1" style={{ minWidth: 520 }}>
          <SearchTable rows={rows} total="9.2M" placeholder="Search files" filters={["Type", "Status", "Size"]} match={(r) => r.n + r.w}
            head={["File", "Website", "Type", "Size", "Uploaded", "Status", ""]}
            render={(r) => [<div key="f" className="row g10"><Jewel tone={r.j} style={{ width: 46, height: 32, borderRadius: 6 }} /><div><div className="b">{r.n}</div><div className="xs mut">{r.w}</div></div></div>, r.w, r.t, r.s, <span key="d" className="mut">{r.d}</span>, <Pill key="s" tone={r.st[1]}>{r.st[0]}</Pill>,
              <DropMenu key="m" trigger={(o) => <Btn size="sm" variant="ghost" iconOnly icon="moreh" tip="Actions" onClick={o} />} items={[{ label: "Compress now", icon: "zap", onClick: () => { setRows((x) => x.map((y) => (y.n === r.n ? { ...y, st: ["OK", "ok"] } : y))); toast("File compressed"); } }, "divider", { label: "Remove file", icon: "trash", danger: true, onClick: () => setRows((x) => x.filter((y) => y.n !== r.n)) }]} />]} />
        </div>
      </div>
    </AdminPage>
  );
}
