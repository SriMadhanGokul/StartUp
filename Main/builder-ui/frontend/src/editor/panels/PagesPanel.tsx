"use client";
import { useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { Btn, ConfirmDialog, DropMenu, Field, Pill, TextInput, ToggleRow, toast } from "@/components/ui/primitives";
import { business } from "@/lib/mock";
import { SortableList } from "../Sortable";
import { uid } from "../registry";
import { useEditor } from "../store";
import type { Page } from "../types";

function Thumb({ p }: { p: Page }) {
  if (p.kind === "smart") return <span className="si" style={{ width: 46, height: 32, borderRadius: 6, background: "var(--p1)", color: "var(--p)" }}><Icon name={p.icon} size={16} /></span>;
  const textual = ["faq", "privacy", "terms", "blog"].includes(p.id);
  return (
    <div style={{ width: 46, height: 32, borderRadius: 6, border: "1px solid var(--line)", background: "#FFFCF8", padding: 4, display: "flex", flexDirection: "column", gap: 2, flex: "none" }}>
      <i style={{ display: "block", height: 3, borderRadius: 2, background: "#E8DCCB", width: "55%" }} />
      {textual ? [80, 100, 70].map((w) => <i key={w} style={{ display: "block", height: 3, borderRadius: 2, background: "#E8DCCB", width: `${w}%` }} />)
        : <div style={{ flex: 1, borderRadius: 3, background: p.id === "shop" ? "repeating-linear-gradient(90deg,#EADAC2 0 8px,#fff 8px 10px)" : "linear-gradient(135deg,#F2E6D3,#D9BE92)" }} />}
    </div>
  );
}

/** Left panel: all pages grouped by where they appear, drag to reorder, page actions. */
export function PagesPanel() {
  const { doc, pageId, selectPage, edit, set } = useEditor();
  const [del, setDel] = useState<Page | null>(null);
  const [renaming, setRenaming] = useState<string | null>(null);

  const groups: [string, Page[]][] = [
    ["Main menu", doc.pages.filter((p) => p.kind === "static" && p.inMenu)],
    ["Footer only", doc.pages.filter((p) => p.kind === "static" && !p.inMenu)],
    ["Smart templates", doc.pages.filter((p) => p.kind === "smart")],
  ];
  const move = (list: Page[]) => (from: number, to: number) => edit((d) => {
    const a = d.pages.findIndex((p) => p.id === list[from].id);
    const b = d.pages.findIndex((p) => p.id === list[to].id);
    const [m] = d.pages.splice(a, 1);
    d.pages.splice(b, 0, m);
  });
  const duplicate = (p: Page) => edit((d) => {
    const i = d.pages.findIndex((x) => x.id === p.id);
    d.pages.splice(i + 1, 0, { ...structuredClone(p), id: uid("p"), name: p.name + " copy", path: p.path + "-copy", status: "draft", sections: p.sections.map((s) => ({ ...structuredClone(s), id: uid() })) });
  });

  return (
    <aside className="lp" style={{ width: 300, overflowY: "auto" }}>
      <div className="lp-h"><div><h2>Pages</h2><div className="xs mut" style={{ marginTop: 2 }}>{doc.pages.filter((p) => p.kind === "static").length} pages · drag to reorder</div></div><Btn size="sm" variant="pr" icon="plus" onClick={() => set({ addPageOpen: true })}>Add Page</Btn></div>
      <button className="pagesel" style={{ background: "#fff", marginBottom: 4 }} onClick={() => set({ panel: "menus" })}><Icon name="menu" size={15} color="#7C3AED" /><div className="f1 sm b" style={{ textAlign: "left" }}>Edit menus</div><Icon name="chevr" size={14} color="#9A97AE" /></button>
      {groups.map(([g, list]) => (
        <div key={g}>
          <div className="nav-sec" style={{ margin: "12px 4px 4px" }}>{g}</div>
          <SortableList items={list} onMove={move(list)} render={(p, handle) => (
            <div className={clsx("row g10")} onClick={() => selectPage(p.id)}
              style={{ padding: "4px 8px", borderRadius: 11, cursor: "pointer", border: `1px solid ${p.id === pageId ? "var(--p3)" : "transparent"}`, background: p.id === pageId ? "var(--p05)" : undefined }}>
              {p.kind === "static" ? <span {...handle} aria-label="Drag to reorder"><Icon name="drag" size={14} color="#C4C1D2" /></span> : <span style={{ width: 14 }} />}
              <Thumb p={p} />
              <div className="f1" style={{ minWidth: 0 }}>
                {renaming === p.id ? (
                  <input autoFocus defaultValue={p.name} onClick={(e) => e.stopPropagation()} style={{ border: "1px solid var(--p)", borderRadius: 6, padding: "2px 6px", fontSize: 12.5 }}
                    onBlur={(e) => { const v = e.target.value.trim(); if (v) edit((d) => { d.pages.find((x) => x.id === p.id)!.name = v; }); setRenaming(null); }}
                    onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()} />
                ) : <div className="row g6 b" style={{ fontSize: 12.5 }}>{p.name}{p.id === "home" && <Icon name="home" size={12} color="#9A97AE" />}</div>}
                <div className="xs mut" style={{ marginTop: 2 }}>
                  {p.kind === "smart" ? p.usedBy
                    : !p.showOnSite ? <Pill small icon="eyeoff">Hidden</Pill>
                    : !p.inMenu ? <Pill small icon="eyeoff">Not in menu</Pill>
                    : p.status === "published" ? <Pill small tone="ok" dot>Published</Pill> : <Pill small tone="warn" dot>Draft</Pill>}
                </div>
              </div>
              {p.kind === "smart" ? <Pill small tone="p" icon="zap">Auto</Pill> : (
                <DropMenu trigger={(open) => <button className="btn sm icon ghost" aria-label="Page options" onClick={open}><Icon name="more" size={15} color="#9A97AE" /></button>} items={[
                  { label: "Edit page", icon: "pen", onClick: () => { selectPage(p.id); set({ panel: "sections" }); } },
                  { label: "Rename", icon: "type", onClick: () => setRenaming(p.id) },
                  { label: "Duplicate", icon: "copy", onClick: () => duplicate(p) },
                  { label: p.inMenu ? "Hide from menu" : "Show in menu", icon: p.inMenu ? "eyeoff" : "eye", onClick: () => edit((d) => { const x = d.pages.find((y) => y.id === p.id)!; x.inMenu = !x.inMenu; }) },
                  { label: "SEO settings", icon: "search", onClick: () => selectPage(p.id) },
                  "divider",
                  { label: "Delete page", icon: "trash", danger: true, onClick: () => setDel(p) },
                ]} />
              )}
            </div>
          )} />
        </div>
      ))}
      <ConfirmDialog open={!!del} title={`Delete “${del?.name}” page?`} desc="It will be moved to trash for 30 days. Links to it in your menu will be removed."
        onConfirm={() => { if (!del) return; edit((d) => { d.pages = d.pages.filter((p) => p.id !== del.id); }); if (pageId === del.id) selectPage("home"); toast("Page moved to trash"); }} onClose={() => setDel(null)} />
    </aside>
  );
}

/** Right panel shown in Pages mode: settings for the selected page. */
export function PageSettings() {
  const { edit } = useEditor();
  const p = useEditor((s) => s.page());
  const up = (fn: (x: Page) => void) => edit((d) => fn(d.pages.find((x) => x.id === p.id)!));
  return (
    <aside className="rp">
      <div className="rp-h"><div className="row g8"><span className="si big"><Icon name={p.icon} size={16} /></span><div><div className="b md">{p.name}</div><div className="xs mut">Page settings</div></div></div>
        {p.status === "published" ? <Pill tone="ok" dot>Published</Pill> : <Pill tone="warn" dot>Draft</Pill>}</div>
      <div className="rp-b" style={{ overflowY: "auto" }}>
        <Field label="Page name" hint="Shown in your website menu."><TextInput value={p.name} onChange={(v) => up((x) => { x.name = v; })} /></Field>
        {p.kind === "static" && <Field label="Page address"><TextInput prefix={`${business.domain}/`} value={p.path} onChange={(v) => up((x) => { x.path = v.toLowerCase().replace(/[^a-z0-9-]/g, "-"); })} /></Field>}
        {p.kind === "static" ? (
          <div className="col g8">
            <ToggleRow title="Show on website" desc="Visitors can open this page" on={p.showOnSite} onChange={(v) => up((x) => { x.showOnSite = v; })} />
            <ToggleRow title="Show in main menu" desc="Adds a link in the top menu" on={p.inMenu} onChange={(v) => up((x) => { x.inMenu = v; })} />
            <ToggleRow title="Show in footer" desc="Adds a link at the bottom" on={p.inFooter} onChange={(v) => up((x) => { x.inFooter = v; })} />
          </div>
        ) : <div className="row g10 xs" style={{ padding: "10px 12px", borderRadius: 10, background: "var(--p05)", border: "1px solid var(--p2)" }}><Icon name="zap" size={14} color="#7C3AED" />{p.usedBy}. Each item gets its own address automatically.</div>}
        <Field label={<>Google preview <Pill small tone={p.seoDescription.length > 50 ? "ok" : "warn"} style={{ marginLeft: "auto" }}>{p.seoDescription.length > 50 ? "Good" : "Add a description"}</Pill></>}>
          <div style={{ border: "1px solid var(--line)", borderRadius: 10, padding: "10px 12px" }}>
            <div className="xs" style={{ color: "#3C7A3C" }}>{business.domain} › {p.path || ""}</div>
            <div style={{ color: "#1A0DAB", fontSize: 13.5, margin: "2px 0" }}>{p.seoTitle}</div>
            <div className="xs mut" style={{ lineHeight: 1.45 }}>{p.seoDescription || "No description yet. Google will pick some text from the page."}</div>
          </div>
        </Field>
        <Field label="Page title in Google"><TextInput value={p.seoTitle} onChange={(v) => up((x) => { x.seoTitle = v; })} /></Field>
        <Field label="Page description"><TextInput value={p.seoDescription} onChange={(v) => up((x) => { x.seoDescription = v; })} placeholder="One or two sentences about this page" /></Field>
      </div>
    </aside>
  );
}
