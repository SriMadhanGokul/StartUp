"use client";
import { useState } from "react";
import { AdminPage } from "@/components/admin";
import { Icon } from "@/components/ui/Icon";
import { Btn, Pill } from "@/components/ui/primitives";
import { REGISTRY } from "@/editor/registry";
import { seedDoc } from "@/editor/seed";

/** Page types and their default section lists, read from the seed template. */
export default function PageTemplatesAdmin() {
  const [pages] = useState(() => seedDoc().pages);
  return (
    <AdminPage title="Page Template Management" sub="Default layouts for each page type. Smart pages fill in automatically from data." actions={<Btn variant="pr" icon="plus">New Page Type</Btn>}>
      <div className="row g10" style={{ padding: "11px 14px", borderRadius: 12, background: "var(--p05)", border: "1px solid var(--p2)" }}><Icon name="zap" size={16} color="#7C3AED" /><span className="sm"><b>Smart pages</b> like Product Details and Blog Post are designed once and reused for every product or article.</span></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 14 }}>
        {pages.map((p) => {
          const kind = p.kind === "smart" ? "Smart" : ["privacy", "terms"].includes(p.id) ? "Legal" : "Static";
          return (
            <div key={p.id} className="card sect col g10">
              <div className="row sb"><div className="row g10"><span className={`ic2${kind === "Smart" ? "" : " n"}`}><Icon name={p.icon} size={16} /></span><div><div className="b">{p.name}</div><div className="xs mut">In {kind === "Smart" ? 96 : 128} templates</div></div></div><Pill tone={kind === "Smart" ? "p" : kind === "Legal" ? "blue" : "gr"}>{kind}</Pill></div>
              <div className="row wrap g4">{p.sections.filter((s) => s.type !== "header" && s.type !== "footer").map((s) => <span key={s.id} className="pill gr" style={{ background: "#F7F6FA" }}>{REGISTRY[s.type].name}</span>)}</div>
              <div className="row sb xs"><span className="mut">{p.id === "product" ? "Fills from product data" : p.id === "post" ? "Fills from blog posts" : "Default layout"}</span><span className="b" style={{ color: "var(--p6)" }}>Edit layout →</span></div>
            </div>
          );
        })}
      </div>
    </AdminPage>
  );
}
