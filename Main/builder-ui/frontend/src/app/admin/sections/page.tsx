"use client";
import { useState } from "react";
import { AdminPage } from "@/components/admin";
import { Btn, Pill, TextInput } from "@/components/ui/primitives";
import { SiteBlock, siteVars } from "@/editor/blocks/SiteBlocks";
import { REGISTRY, makeSection } from "@/editor/registry";
import { seedDoc } from "@/editor/seed";

/** Section library: every registry block, previewed with the real renderer. */
export default function SectionsAdmin() {
  const [doc] = useState(seedDoc);
  const [group, setGroup] = useState("All");
  const [q, setQ] = useState("");
  const defs = Object.values(REGISTRY);
  const groups = ["All", ...Array.from(new Set(defs.map((d) => d.group)))];
  const shown = defs.filter((d) => (group === "All" || d.group === group) && d.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <AdminPage title="Section Library" sub="Reusable sections customers can add in the editor" actions={<><Btn icon="upload">Import section</Btn><Btn variant="pr" icon="plus">New Section</Btn></>}>
      <div className="row g6 wrap">{groups.map((g) => <Btn key={g} size="sm" variant={group === g ? "soft" : "default"} onClick={() => setGroup(g)}>{g} {g === "All" ? defs.length : defs.filter((d) => d.group === g).length}</Btn>)}<div className="f1" /><TextInput icon="search" value={q} onChange={setQ} placeholder="Search sections" style={{ height: 32, width: 220 }} /></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 14 }}>
        {shown.map((d) => (
          <div key={d.type} className="card" style={{ overflow: "hidden" }}>
            <div style={{ height: 120, overflow: "hidden", pointerEvents: "none", borderBottom: "1px solid var(--line)", ...siteVars(doc) }}><div style={{ width: 1000, zoom: 0.27 }}><SiteBlock s={makeSection(d.type)} ctx={{ device: "desktop", doc }} /></div></div>
            <div style={{ padding: "10px 12px" }}>
              <div className="row sb"><b className="sm">{d.name}</b>{d.group === "Smart" ? <Pill tone="p">Smart</Pill> : d.type === "newsletter" ? <Pill tone="warn">Beta</Pill> : <Pill tone="ok">Live</Pill>}</div>
              <div className="row sb xs mut" style={{ marginTop: 4 }}><span className="code">{d.type}</span><span>{d.fields.length} settings</span></div>
            </div>
          </div>
        ))}
      </div>
    </AdminPage>
  );
}
