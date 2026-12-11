"use client";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Btn, Modal, TextInput } from "@/components/ui/primitives";
import { SiteBlock, siteVars } from "../blocks/SiteBlocks";
import { REGISTRY, makeSection, type BlockDef } from "../registry";
import { useEditor } from "../store";

const GROUPS: [BlockDef["group"] | "Suggested", IconName][] = [
  ["Suggested", "sparkles"], ["Hero banners", "image"], ["About & story", "book"], ["Products", "bag"], ["Testimonials", "msg"],
  ["Gallery", "grid"], ["FAQ", "help"], ["Contact & forms", "mail"], ["Newsletter", "zap"], ["Features", "star"], ["Page parts", "blocks"],
];
const SUGGESTED = ["testimonials", "about", "newsletter", "gallery"];

/** Section library: as a tab inside the Sections panel (`inline`) or the large Add Section picker (`modal`). */
export function SectionLibraryPanel({ mode }: { mode: "inline" | "modal" }) {
  const { libraryOpen, set, addSection, doc } = useEditor();
  const page = useEditor((s) => s.page());
  const selectedName = useEditor((s) => s.selected()?.name);
  const [group, setGroup] = useState<(typeof GROUPS)[number][0]>("Suggested");
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<string>("testimonials");

  const defs = useMemo(() => Object.values(REGISTRY).filter((d) => d.inLibrary), []);
  const shown = defs.filter((d) =>
    (q ? (d.name + d.description).toLowerCase().includes(q.toLowerCase()) : group === "Suggested" ? SUGGESTED.includes(d.type) : d.group === group));

  const Card = ({ d }: { d: BlockDef }) => (
    <div className={clsx("vc-card")} onClick={() => setPicked(d.type)}
      style={{ border: `1.5px solid ${picked === d.type ? "var(--p)" : "var(--line)"}`, boxShadow: picked === d.type ? "0 0 0 4px rgba(124,58,237,.1)" : undefined, borderRadius: 14, overflow: "hidden", background: "#fff", cursor: "pointer" }}>
      <div style={{ height: mode === "modal" ? 150 : 96, overflow: "hidden", pointerEvents: "none", position: "relative", ...siteVars(doc) }}>
        <div style={{ width: 1000, zoom: mode === "modal" ? 0.44 : 0.24 }}><SiteBlock s={makeSection(d.type)} ctx={{ device: "desktop", doc }} /></div>
      </div>
      <div className="row sb" style={{ padding: "10px 12px", gap: 8 }}>
        <div style={{ minWidth: 0 }}><div className="b sm">{d.name}</div><div className="xs mut" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.description}</div></div>
        <Btn size="sm" variant={picked === d.type ? "pr" : "default"} icon="plus" onClick={(e) => { e.stopPropagation(); addSection(d.type); }}>Add</Btn>
      </div>
    </div>
  );

  if (mode === "inline")
    return (
      <div className="col g10" style={{ marginTop: 12 }}>
        <TextInput icon="search" value={q} onChange={setQ} placeholder="Search sections" style={{ height: 34 }} />
        <div className="row wrap g6">{GROUPS.slice(0, 8).map(([g]) => <span key={g} onClick={() => { setGroup(g); setQ(""); }} className={clsx("pill", group === g && !q ? "p" : "gr")} style={{ cursor: "pointer" }}>{g}</span>)}</div>
        {shown.map((d) => <Card key={d.type} d={d} />)}
        <Btn variant="ai" icon="sparkles" onClick={() => set({ aiOpen: true })}>Describe a section to AI</Btn>
      </div>
    );

  return (
    <Modal open={libraryOpen} onClose={() => set({ libraryOpen: false })} width={1080}>
      <div className="row" style={{ height: 640, alignItems: "stretch" }}>
        <div className="col" style={{ width: 210, background: "#FAF9FD", borderRight: "1px solid var(--line)", padding: "16px 12px", gap: 2 }}>
          <div className="b md" style={{ padding: "2px 8px 10px" }}>Add a section</div>
          {GROUPS.map(([g, ic]) => {
            const count = g === "Suggested" ? 0 : defs.filter((d) => d.group === g).length;
            return (
              <button key={g} onClick={() => { setGroup(g); setQ(""); }} className="row g8"
                style={{ height: 34, padding: "0 10px", borderRadius: 9, fontSize: 12.5, fontWeight: group === g ? 600 : 500, color: group === g ? "var(--p6)" : "var(--ink2)", background: group === g ? "#fff" : "transparent", border: group === g ? "1px solid var(--line)" : "1px solid transparent", boxShadow: group === g ? "var(--sh)" : undefined, textAlign: "left" }}>
                <Icon name={ic} size={15} />{g}{count > 0 && <span className="xs mut2" style={{ marginLeft: "auto" }}>{count}</span>}
              </button>
            );
          })}
        </div>
        <div className="f1 col" style={{ minWidth: 0 }}>
          <div className="row sb" style={{ padding: "16px 20px", borderBottom: "1px solid var(--line)" }}>
            <TextInput icon="search" value={q} onChange={setQ} placeholder="Search sections, e.g. “reviews”" style={{ width: 360 }} />
            <div className="row g8"><Btn variant="ai" icon="sparkles" onClick={() => set({ libraryOpen: false, aiOpen: true })}>Describe it to AI</Btn><Btn variant="ghost" iconOnly icon="x" tip="Close" onClick={() => set({ libraryOpen: false })} /></div>
          </div>
          <div className="f1" style={{ padding: "16px 20px", overflowY: "auto" }}>
            {group === "Suggested" && !q && <div className="row g6 xs b" style={{ color: "var(--p6)", marginBottom: 10 }}><Icon name="sparkles" size={13} />Suggested for this page · already styled to match your theme</div>}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>{shown.map((d) => <Card key={d.type} d={d} />)}</div>
            {!shown.length && <div className="mut" style={{ padding: 40, textAlign: "center" }}>No sections match “{q}”. Try another word or ask AI.</div>}
          </div>
          <div className="row sb" style={{ padding: "12px 20px", borderTop: "1px solid var(--line)" }}>
            <span className="xs mut">Section will be added {selectedName ? <>below <b style={{ color: "var(--ink)" }}>{selectedName}</b></> : <>to <b style={{ color: "var(--ink)" }}>{page.name}</b></>}</span>
            <span className="xs mut">You can drag it anywhere later</span>
          </div>
        </div>
      </div>
    </Modal>
  );
}
