"use client";
import { useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { ConfirmDialog, DropMenu, Pill, Seg } from "@/components/ui/primitives";
import { Jewel } from "@/components/ui/Jewel";
import { REGISTRY } from "../registry";
import { SortableList } from "../Sortable";
import { useEditor } from "../store";
import { SectionLibraryPanel } from "./SectionLibraryPanel";
import type { Device } from "../types";

/** Left panel: sections on the current page (drag to reorder) + the section library tab. */
export function SectionsPanel() {
  const { doc, pageId, selectedId, select, selectPage, reorderSections, updateSection, moveSection, duplicateSection, removeSection, set } = useEditor();
  const page = useEditor((s) => s.page());
  const [tab, setTab] = useState<"page" | "library">("page");
  const [pagePick, setPagePick] = useState(false);
  const [del, setDel] = useState<string | null>(null);
  const [renaming, setRenaming] = useState<string | null>(null);

  return (
    <aside className="lp" style={{ overflowY: "auto" }}>
      <div className="lp-h"><div><h2>Sections</h2><div className="xs mut" style={{ marginTop: 2 }}>On this page · drag to reorder</div></div></div>

      <div style={{ position: "relative" }}>
        <button className="pagesel" style={{ width: "100%", background: "#fff", textAlign: "left" }} onClick={() => setPagePick((v) => !v)}>
          <Icon name={page.kind === "smart" ? "zap" : "file"} size={15} color="#7C3AED" />
          <div className="f1" style={{ minWidth: 0 }}><div className="xs mut">Editing page</div><div className="b" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{page.name}</div></div>
          <Icon name="chevd" size={15} color="#9A97AE" />
        </button>
        {pagePick && (
          <div className="menu-pop" style={{ top: "calc(100% + 4px)", left: 0, right: 0, maxHeight: 320, overflowY: "auto" }}>
            {doc.pages.map((p) => <button key={p.id} onClick={() => { selectPage(p.id); setPagePick(false); }}><Icon name={p.icon} size={14} />{p.name}{p.id === pageId && <Icon name="check" size={13} color="#7C3AED" style={{ marginLeft: "auto" }} />}</button>)}
          </div>
        )}
      </div>

      <div style={{ marginTop: 12 }}><Seg full value={tab} onChange={setTab} options={[{ value: "page", label: "On this page" }, { value: "library", label: "Library" }]} /></div>

      {tab === "library" ? <SectionLibraryPanel mode="inline" /> : (
        <>
          {page.kind === "smart" && (
            <div className="col g8" style={{ marginTop: 12 }}>
              <div className="row g10" style={{ padding: "11px 12px", borderRadius: 12, background: "var(--p05)", border: "1px solid var(--p2)", alignItems: "flex-start" }}>
                <Icon name="zap" size={16} color="#7C3AED" /><div className="xs" style={{ lineHeight: 1.5 }}><b>Design once, used everywhere.</b> {page.usedBy}. Content comes from your {page.id === "post" ? "Blog" : "Products"} list.</div>
              </div>
              <div className="pagesel"><Jewel kind={page.id === "post" ? "neck" : "ring"} tone="a" style={{ width: 30, height: 30, borderRadius: 7 }} /><div className="f1"><div className="xs mut">Previewing with</div><div className="b sm">{page.id === "post" ? "How to care for your gold…" : "Aria Solitaire Ring"}</div></div><Icon name="chevd" size={15} color="#9A97AE" /></div>
            </div>
          )}
          <div className="xs mut" style={{ margin: "14px 2px 8px" }}>{page.sections.length} sections</div>
          <div className="secs">
            <SortableList items={page.sections} onMove={reorderSections} render={(s, handle) => {
              const def = REGISTRY[s.type];
              const onlyOn = (Object.keys(s.devices) as Device[]).filter((d) => s.devices[d]);
              return (
                <div className={clsx("sec", s.id === selectedId && "on", s.hidden && "dim")} onClick={() => select(s.id)} title={s.name}>
                  <span {...handle} aria-label="Drag to reorder"><Icon name="drag" size={14} color={s.id === selectedId ? "#A78BFA" : "#B9B6C8"} /></span>
                  <span className="si"><Icon name={def.group === "Smart" ? "zap" : def.icon} size={14} /></span>
                  {renaming === s.id ? (
                    <input autoFocus defaultValue={s.name} className="f1" style={{ border: "1px solid var(--p)", borderRadius: 6, padding: "2px 6px", fontSize: 12.5 }}
                      onClick={(e) => e.stopPropagation()}
                      onBlur={(e) => { updateSection(s.id, (x) => { x.name = e.target.value || x.name; }); setRenaming(null); }}
                      onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()} />
                  ) : (
                    <span className="f1" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</span>
                  )}
                  {s.hidden && <Pill small>Hidden</Pill>}
                  {!s.hidden && onlyOn.length < 3 && <Pill small>{onlyOn.length === 1 ? `${cap(onlyOn[0])} only` : "Some devices"}</Pill>}
                  {s.id === selectedId ? (
                    <DropMenu trigger={(open) => <button className="btn sm icon ghost" style={{ width: 24, height: 24 }} aria-label="Section options" onClick={open}><Icon name="moreh" size={14} color="#7C3AED" /></button>} items={[
                      { label: "Rename", icon: "type", onClick: () => setRenaming(s.id) },
                      { label: "Duplicate", icon: "copy", onClick: () => duplicateSection(s.id) },
                      { label: "Move up", icon: "chevl", onClick: () => moveSection(s.id, -1) },
                      { label: "Move down", icon: "chevr", onClick: () => moveSection(s.id, 1) },
                      { label: s.hidden ? "Show" : "Hide", icon: s.hidden ? "eye" : "eyeoff", onClick: () => updateSection(s.id, (x) => { x.hidden = !x.hidden; }) },
                      { label: "Show on devices…", icon: "monitor", onClick: () => set({ rightTab: "advanced" }) },
                      "divider",
                      { label: "Delete", icon: "trash", danger: true, onClick: () => setDel(s.id) },
                    ]} />
                  ) : (
                    <button aria-label={s.hidden ? "Show section" : "Hide section"} data-tip={s.hidden ? "Show" : "Hide"} className="btn sm icon ghost" style={{ width: 24, height: 24 }}
                      onClick={(e) => { e.stopPropagation(); updateSection(s.id, (x) => { x.hidden = !x.hidden; }); }}>
                      <Icon name={s.hidden ? "eyeoff" : "eye"} size={14} color="#B9B6C8" />
                    </button>
                  )}
                </div>
              );
            }} />
          </div>
          <button className="addsec" onClick={() => set({ libraryOpen: true })}><Icon name="plus" size={15} />Add section</button>
          <div className="tipcard" style={{ marginTop: 16 }}><Icon name="sparkles" size={15} color="#7C3AED" /><div><div className="b sm">Tip</div><div className="xs mut" style={{ lineHeight: 1.45 }}>Click any part of your website to edit it. Changes save automatically.</div></div></div>
        </>
      )}
      <ConfirmDialog open={!!del} title="Delete this section?" desc="You can undo this straight away with Ctrl+Z." onConfirm={() => del && removeSection(del)} onClose={() => setDel(null)} />
    </aside>
  );
}
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
