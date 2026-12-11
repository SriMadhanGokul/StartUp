"use client";
import { useState } from "react";
import { AdminPage, SearchTable } from "@/components/admin";
import { Icon } from "@/components/ui/Icon";
import { Btn, Pill } from "@/components/ui/primitives";
import { REGISTRY, makeSection } from "@/editor/registry";
import { SiteBlock, siteVars } from "@/editor/blocks/SiteBlocks";
import { seedDoc } from "@/editor/seed";
import type { BlockType } from "@/editor/types";

const TYPE_TONE = { text: "gr", textarea: "gr", images: "blue", buttons: "p", items: "p", toggle: "gr", linked: "blue" } as const;

/** Component registry viewer. Fields listed here are exactly what the editor's right panel shows. */
export default function ComponentsAdmin() {
  const [sel, setSel] = useState<BlockType>("hero");
  const [doc] = useState(seedDoc);
  const d = REGISTRY[sel];
  const rows = Object.values(REGISTRY);
  return (
    <AdminPage title="Component Library" sub="The component registry: building blocks that templates and sections can use" actions={<><Btn icon="book">Docs</Btn><Btn variant="pr" icon="plus">Register Component</Btn></>}>
      <div className="row g16 wrap" style={{ alignItems: "flex-start" }}>
        <div className="f1" style={{ minWidth: 520 }}>
          <SearchTable rows={rows} total={String(rows.length)} placeholder="Search components" filters={["Group", "Status"]} match={(r) => r.type + r.name}
            head={["Component", "Group", "Settings", "Version", "Status"]}
            render={(r) => [
              <button key="c" onClick={() => setSel(r.type)} className="row g10" style={{ background: "none", border: "none" }}><span className="ic2 sm"><Icon name={r.icon} size={14} /></span><span className="code b" style={{ color: sel === r.type ? "var(--p6)" : undefined }}>{r.type}</span></button>,
              r.group, `${r.fields.length} fields`, <span key="v" className="code">v1.0.0</span>, r.type === "newsletter" ? <Pill key="s" tone="warn">Beta</Pill> : <Pill key="s" tone="ok">Stable</Pill>,
            ]} />
        </div>
        <div className="card sect col g10" style={{ width: 380 }}>
          <div className="row sb"><div><div className="code b md">{d.type}</div><div className="xs mut">{d.name} · {d.group}</div></div><Pill tone="ok">Stable</Pill></div>
          <div style={{ border: "1px solid var(--line)", borderRadius: 12, overflow: "hidden", height: 150, pointerEvents: "none", ...siteVars(doc) }}><div style={{ width: 1000, zoom: 0.35 }}><SiteBlock s={makeSection(d.type)} ctx={{ device: "desktop", doc }} /></div></div>
          <div className="b sm" style={{ marginTop: 4 }}>Editable settings</div>
          {d.fields.map((f) => (
            <div key={f.key} className="row g8" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}><span className="code b f1">{f.key}</span><span className="xs mut">{f.label}</span><Pill tone={TYPE_TONE[f.type]} style={{ fontFamily: "ui-monospace,monospace" }}>{f.type}</Pill></div>
          ))}
          <div className="xs mut" style={{ lineHeight: 1.5 }}>Only settings listed here appear in the customer’s editor panel. New components are added in code (<span className="code">src/editor/registry.ts</span>); templates and sections that use them need no code.</div>
        </div>
      </div>
    </AdminPage>
  );
}
