"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Btn, Seg, toast } from "@/components/ui/primitives";
import { SiteBlock, siteVars } from "./blocks/SiteBlocks";
import { useEditor, useHydrated } from "./store";
import type { Device } from "./types";

const W: Record<Device, number | string> = { desktop: "100%", tablet: 768, mobile: 390 };

/** Full-screen preview of the draft website, with clickable menu navigation. */
export function PreviewMode() {
  const ready = useHydrated();
  const [device, setDevice] = useState<Device>("desktop");
  const { doc, set } = useEditor();
  const [pageId, setPageId] = useState("home");
  if (!ready) return null;
  const page = doc.pages.find((p) => p.id === pageId) ?? doc.pages[0];
  const go = (target: string) => { const p = doc.pages.find((x) => x.name === target || x.name.startsWith(target)); if (p) { setPageId(p.id); window.scrollTo(0, 0); } };
  return (
    <div style={{ minHeight: "100vh", background: device === "desktop" ? "#fff" : "#EFECF6" }}>
      <div className="row g12" style={{ height: 52, background: "#16122B", color: "#fff", padding: "0 16px", position: "sticky", top: 0, zIndex: 10 }}>
        <Link href="/editor" className="btn sm" style={{ background: "rgba(255,255,255,.08)", borderColor: "transparent", color: "#fff" }}><Icon name="chevl" size={14} />Back to editor</Link>
        <span className="pill" style={{ background: "#FEF4E2", color: "#92400E" }}><Icon name="eye" size={11} />Preview · draft, not published yet</span>
        <div className="f1 row" style={{ justifyContent: "center" }}>
          <Seg value={device} onChange={setDevice} options={[{ value: "desktop", label: "Desktop", icon: "monitor" }, { value: "tablet", label: "Tablet", icon: "tablet" }, { value: "mobile", label: "Mobile", icon: "phone" }]} className="dark-seg" />
        </div>
        <Btn size="sm" icon="link" style={{ background: "rgba(255,255,255,.08)", borderColor: "transparent", color: "#fff" }} onClick={() => { navigator.clipboard?.writeText(window.location.href); toast("Preview link copied"); }}>Share preview link</Btn>
        <Link href="/editor" className="btn sm pr" onClick={() => set({ publishStep: "confirm" })}><Icon name="rocket" size={13} />Publish Website</Link>
      </div>
      <div style={{ display: "flex", justifyContent: "center", padding: device === "desktop" ? 0 : 24 }}>
        <div style={{ width: W[device], borderRadius: device === "desktop" ? 0 : 20, overflow: "hidden", boxShadow: device === "desktop" ? undefined : "0 20px 60px rgba(40,20,90,.18)", ...siteVars(doc) }}>
          {page.sections.filter((s) => !s.hidden && s.devices[device]).map((s) => <SiteBlock key={s.id} s={s} ctx={{ device, doc, onNavigate: go }} />)}
        </div>
      </div>
    </div>
  );
}
