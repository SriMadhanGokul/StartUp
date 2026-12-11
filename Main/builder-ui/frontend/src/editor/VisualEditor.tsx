"use client";
import Link from "next/link";
import { useEffect } from "react";
import clsx from "clsx";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Btn, Seg } from "@/components/ui/primitives";
import { business } from "@/lib/mock";
import { AIPanel } from "./AIPanel";
import { Canvas } from "./Canvas";
import { PublishFlow } from "./PublishFlow";
import { REGISTRY } from "./registry";
import { useEditor, useHydrated, useNow, type Panel } from "./store";
import { AddPageModal } from "./panels/AddPageModal";
import { MenuEditor, MenuItemSettings } from "./panels/MenuEditor";
import { HomePanel, MediaPanel, ProductsPanel, SettingsPanel, WidgetsPanel } from "./panels/OtherPanels";
import { PageSettings, PagesPanel } from "./panels/PagesPanel";
import { SectionLibraryPanel } from "./panels/SectionLibraryPanel";
import { SectionsPanel } from "./panels/SectionsPanel";
import { SiteDesignForm } from "./panels/SiteDesignForm";
import { StylesDesignTab } from "./panels/StylesDesignTab";
import { UiTab } from "./panels/UiTab";

const RAIL: [Panel, IconName, string][] = [["home", "home", "Home"], ["pages", "files", "Pages"], ["sections", "blocks", "Sections"], ["design", "palette", "Design"], ["widgets", "puzzle", "Widgets"], ["products", "bag", "Products"], ["media", "image", "Media"]];

/** The full-screen visual website editor. */
export function VisualEditor() {
  const ready = useHydrated();
  const now = useNow();
  const st = useEditor();
  const { panel, set, device, undo, redo, past, future, saving, savedAt, aiOpen, rightTab, zoom } = st;
  const page = useEditor((s) => s.page());
  const sel = useEditor((s) => s.selected());

  // Open a panel from the URL hash (e.g. /editor#pages, /editor#ai) once the draft is loaded.
  useEffect(() => {
    if (!ready) return;
    const h = window.location.hash.slice(1);
    if (h === "pages") set({ panel: "pages" });
    if (h === "ai") set({ aiOpen: true });
  }, [ready, set]);

  // Keyboard shortcuts
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input,textarea,[contenteditable]");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !typing) { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y" && !typing) { e.preventDefault(); redo(); }
      if (e.key === "Escape" && !typing) useEditor.getState().select(null);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [undo, redo]);

  if (!ready) return <div className="ed" style={{ alignItems: "center", justifyContent: "center" }}><Icon name="refresh" size={22} color="#7C3AED" className="spin" /></div>;

  const left = {
    home: <HomePanel />, pages: <PagesPanel />, menus: <MenuEditor />, sections: <SectionsPanel />, design: <SiteDesignForm />,
    widgets: <WidgetsPanel />, products: <ProductsPanel />, media: <MediaPanel />, settings: <SettingsPanel />,
  }[panel];

  let right: React.ReactNode;
  if (aiOpen) right = <AIPanel />;
  else if (panel === "menus") right = <MenuItemSettings />;
  else if (panel === "pages" && !sel) right = <PageSettings />;
  else if (sel) {
    const def = REGISTRY[sel.type];
    const idx = page.sections.findIndex((x) => x.id === sel.id);
    right = (
      <aside className="rp">
        <div className="rp-h"><div className="row g8" style={{ minWidth: 0 }}><span className="si big"><Icon name={def.group === "Smart" ? "zap" : def.icon} size={16} /></span><div style={{ minWidth: 0 }}><div className="b md" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{sel.name}</div><div className="xs mut">{page.name} page · Section {idx + 1} of {page.sections.length}</div></div></div>
          <Btn variant="ghost" size="sm" iconOnly icon="x" tip="Close" onClick={() => st.select(null)} /></div>
        <div className="tabs">{(["content", "style", "advanced"] as const).map((t) => <span key={t} className={clsx(rightTab === t && "on")} onClick={() => set({ rightTab: t })} style={{ textTransform: "capitalize" }}>{t}</span>)}</div>
        {rightTab === "style" ? <StylesDesignTab s={sel} /> : <UiTab s={sel} tab={rightTab} />}
      </aside>
    );
  } else if (panel === "design") right = null;
  else right = (
    <aside className="rp"><div className="col" style={{ padding: 24, gap: 10, alignItems: "center", textAlign: "center", marginTop: 40 }}>
      <span className="ic2"><Icon name="monitor" size={17} /></span><div className="b">Click any part of your page</div>
      <div className="sm mut" style={{ lineHeight: 1.5 }}>Its text, photos and style options will appear here.</div>
    </div></aside>
  );

  const saved = Math.max(0, Math.round((now - savedAt) / 1000));
  return (
    <div className="ed">
      <header className="etop">
        <div className="row g12" style={{ width: 336 }}>
          <Link href="/dashboard" className="logo"><div className="mk"><Icon name="layers" /></div>Lumora</Link>
          <div className="vsep" />
          <div className="col" style={{ minWidth: 0 }}><div className="row g6 b md">{business.name} <Icon name="chevd" size={14} color="#9A97AE" /></div><div className="xs mut row g4"><span className="pill gr" style={{ height: 17, fontSize: 10, padding: "0 6px" }}>Draft</span>{business.subdomain}</div></div>
        </div>
        <div className="row g8 f1" style={{ justifyContent: "center" }}>
          <Seg value={device} onChange={(v) => set({ device: v })} options={[{ value: "desktop", label: "Desktop", icon: "monitor" }, { value: "tablet", label: "Tablet", icon: "tablet" }, { value: "mobile", label: "Mobile", icon: "phone" }]} />
          <div className="vsep" />
          <Btn variant="ghost" iconOnly icon="undo" tip="Undo (Ctrl+Z)" disabled={!past.length} onClick={undo} />
          <Btn variant="ghost" iconOnly icon="redo" tip="Redo (Ctrl+Shift+Z)" disabled={!future.length} onClick={redo} />
          <label className="row g4 sm mut" style={{ marginLeft: 4 }}>
            <select aria-label="Zoom" value={String(zoom)} onChange={(e) => set({ zoom: e.target.value === "fit" ? "fit" : (+e.target.value as 50 | 75 | 100) })} style={{ width: "auto", fontWeight: 600, color: "var(--ink2)" }}>
              <option value="fit">Fit</option><option value="50">50%</option><option value="75">75%</option><option value="100">100%</option>
            </select>
          </label>
        </div>
        <div className="row g8">
          <Btn variant="ai" icon="sparkles" onClick={() => set({ aiOpen: !aiOpen })} style={aiOpen ? { background: "var(--p1)" } : undefined}>AI Assistant</Btn>
          <Btn icon="save" onClick={() => set({ saving: "saved", savedAt: Date.now() })}>Save Draft</Btn>
          <Link href="/preview" target="_blank" className="btn"><Icon name="eye" />Preview</Link>
          <Btn variant="pr" icon="rocket" onClick={() => set({ publishStep: "confirm" })}>Publish Website</Btn>
        </div>
      </header>
      <div className="ebody">
        <nav className="rail">
          {RAIL.map(([id, ic, label]) => <a key={id} className={clsx((panel === id || (id === "pages" && panel === "menus")) && "on")} onClick={() => set({ panel: id })}><Icon name={ic} size={19} />{label}</a>)}
          <div className="f1" />
          <a className={clsx(panel === "settings" && "on")} onClick={() => set({ panel: "settings" })}><Icon name="settings" size={19} />Settings</a>
          <Link href="/" className="rail-help" style={{ width: 56, height: 52, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, fontSize: 10, fontWeight: 600, color: "var(--mut)" }}><Icon name="help" size={19} />Help</Link>
        </nav>
        {left}
        <Canvas />
        {right}
      </div>
      <footer className="ebot">
        <div className="row g8">
          {saving === "saving" ? <><Icon name="refresh" size={15} color="#7C3AED" className="spin" /><span>Saving…</span></>
            : <><Icon name="cloudcheck" size={15} color="#16A34A" /><span>All changes saved</span><span className="mut2">· {saved < 10 ? "just now" : `${saved} seconds ago`}</span></>}
        </div>
        <div className="mut">{page.name}{sel ? ` › ${sel.name}` : ""}{sel && rightTab !== "content" ? ` › ${rightTab[0].toUpperCase() + rightTab.slice(1)}` : ""}</div>
        <div className="row g12"><Link href="/preview" target="_blank" className="row g6 mut" style={{ fontWeight: 600 }}><Icon name="ext" size={14} />View Live Site</Link><Btn size="sm" variant="pr" icon="rocket" onClick={() => set({ publishStep: "confirm" })}>Publish Website</Btn></div>
      </footer>
      <SectionLibraryPanel mode="modal" />
      <AddPageModal />
      <PublishFlow />
    </div>
  );
}
