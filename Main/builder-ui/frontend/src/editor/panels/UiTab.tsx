"use client";
import { useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { Jewel, type JewelKind, type JewelTone } from "@/components/ui/Jewel";
import { Btn, Field, Seg, TextArea, TextInput, Toggle } from "@/components/ui/primitives";
import { business } from "@/lib/mock";
import { suggest } from "@/lib/ai";
import { REGISTRY } from "../registry";
import { useEditor } from "../store";
import type { ButtonItem, Device, FieldDef, ListItem, Section } from "../types";

/**
 * Right panel Content tab (and Advanced tab) for the selected section.
 * Fields are generated from the block's registry definition — raw element/tag names are never shown.
 */
export function UiTab({ s, tab }: { s: Section; tab: "content" | "advanced" }) {
  return tab === "advanced" ? <AdvancedTab s={s} /> : <ContentTab s={s} />;
}

function ContentTab({ s }: { s: Section }) {
  const { updateSection, set } = useEditor();
  const def = REGISTRY[s.type];
  const editable = def.fields.filter((f) => f.type !== "linked");
  const linked = def.fields.filter((f) => f.type === "linked");
  const setVal = (k: string, v: Section["content"][string]) => updateSection(s.id, (x) => { x.content[k] = v; });

  if (!def.fields.length)
    return (
      <div className="rp-b"><div className="col" style={{ alignItems: "center", textAlign: "center", padding: "30px 10px", gap: 8 }}>
        <span className="ic2 n"><Icon name="palette" size={17} /></span><div className="b">This section only has style options</div>
        <div className="sm mut">Change its colours, spacing and layout in the Style tab.</div>
        <Btn size="sm" variant="soft" onClick={() => set({ rightTab: "style" })}>Open Style</Btn>
      </div></div>
    );

  return (
    <div className="rp-b" style={{ overflowY: "auto" }}>
      {linked.length > 0 && (
        <>
          <div className="xs mut" style={{ lineHeight: 1.5 }}>These fill in automatically from each {s.type === "postHeader" ? "blog post" : "product"}. Edit them in <b style={{ color: "var(--p6)" }}>{s.type === "postHeader" || s.type === "blogList" ? "Blog" : "Products"}</b>.</div>
          <div className="col g6">{linked.map((f) => (
            <div key={f.key} className="row g8" style={{ padding: "8px 10px", borderRadius: 10, background: "#F5F9FF", border: "1px solid #DBEAFE", fontSize: 12 }}>
              <Icon name={f.type === "linked" ? f.icon : "link"} size={14} color="#2563EB" /><span className="f1">{f.label}</span><Icon name="link" size={13} color="#93C5FD" />
            </div>))}</div>
          {editable.length > 0 && <div className="divider" />}
        </>
      )}
      {editable.map((f) => <FieldEditor key={f.key} f={f} s={s} setVal={setVal} />)}
    </div>
  );
}

function FieldEditor({ f, s, setVal }: { f: FieldDef; s: Section; setVal: (k: string, v: Section["content"][string]) => void }) {
  const v = s.content[f.key];
  const [sug, setSug] = useState<{ text: string; loading: boolean } | null>(null);
  const ask = async () => {
    setSug({ text: "", loading: true });
    const text = await suggest(f.key, typeof v === "string" ? v : "", business.name);
    setSug({ text, loading: false });
  };
  const aiLink = "ai" in f && f.ai ? <button onClick={ask} className="row g4" style={{ fontSize: 11, color: "var(--p6)", fontWeight: 600, background: "none", border: "none" }}><Icon name="sparkles" size={12} />Write with AI</button> : undefined;

  switch (f.type) {
    case "text":
    case "textarea":
      return (
        <div>
          <Field label={f.label} right={aiLink} hint={f.hint}>
            {f.type === "text" ? <TextInput value={typeof v === "string" ? v : ""} onChange={(x) => setVal(f.key, x)} /> : <TextArea rows={f.key === "title" ? 2 : 3} value={typeof v === "string" ? v : ""} onChange={(x) => setVal(f.key, x)} />}
          </Field>
          {sug && (
            <div className="aisug" style={{ marginTop: 8 }}>
              <div className="row g6 xs b" style={{ color: "var(--p6)" }}><Icon name="sparkles" size={13} />AI suggestion</div>
              {sug.loading ? <div className="skel" style={{ height: 34, margin: "8px 0 10px" }} /> : <div className="sm" style={{ margin: "6px 0 10px", lineHeight: 1.45, color: "var(--ink2)" }}>“{sug.text}”</div>}
              <div className="row g6">
                <Btn size="sm" variant="pr" disabled={sug.loading} onClick={() => { setVal(f.key, sug.text); setSug(null); }}>Apply</Btn>
                <Btn size="sm" icon="refresh" disabled={sug.loading} onClick={ask}>Regenerate</Btn>
                <Btn size="sm" variant="ghost" onClick={() => setSug(null)}>Dismiss</Btn>
              </div>
            </div>
          )}
        </div>
      );
    case "toggle":
      return <div className="row g10" style={{ padding: "10px 12px", border: "1px solid var(--line)", borderRadius: 12 }}><div className="f1 sm b">{f.label}</div><Toggle on={v !== false} onChange={(x) => setVal(f.key, x)} label={f.label} /></div>;
    case "images": {
      const imgs = Array.isArray(v) ? (v as string[]) : [];
      const pool = ["neck:a", "ring:e", "ear:d", "bang:f", "neck:b", "ring:a"];
      return (
        <Field label={f.label} hint={f.hint}>
          <div className="row wrap g8">
            {imgs.map((m, i) => { const [k, t] = m.split(":"); return (
              <div key={i} style={{ position: "relative" }}>
                <Jewel kind={k as JewelKind} tone={t as JewelTone} size={40} className="thumb" />
                <button aria-label="Remove photo" onClick={() => setVal(f.key, imgs.filter((_, j) => j !== i))} style={{ position: "absolute", top: -6, right: -6, width: 18, height: 18, borderRadius: "50%", background: "#fff", border: "1px solid var(--line2)", display: "grid", placeItems: "center", padding: 0 }}><Icon name="x" size={10} /></button>
              </div>); })}
            <button className="thumb add" aria-label="Add photo" onClick={() => setVal(f.key, [...imgs, pool[imgs.length % pool.length]])} style={{ background: "#fff" }}><Icon name="plus" size={16} /></button>
          </div>
        </Field>
      );
    }
    case "buttons": {
      const bs = Array.isArray(v) ? (v as ButtonItem[]) : [];
      return (
        <Field label={f.label}>
          {bs.map((b, i) => (
            <div key={i} className="btnrow">
              <span className={clsx("bdot", b.style === "outline" && "o")} />
              <div className="f1"><input value={b.label} onChange={(e) => setVal(f.key, bs.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} className="sm b" style={{ padding: 0 }} />
                <div className="xs mut row g4"><Icon name="link" size={11} />{b.link}</div></div>
              <Icon name="chevr" size={14} color="#9A97AE" />
            </div>
          ))}
        </Field>
      );
    }
    case "items": {
      const items = Array.isArray(v) ? (v as ListItem[]) : [];
      return (
        <Field label={f.label} hint={f.hint}>
          <div className="col g6">
            {items.map((it, i) => (
              <div key={i} style={{ border: "1px solid var(--line)", borderRadius: 10, padding: 8 }} className="col g4">
                <div className="row g6"><input value={it.title} onChange={(e) => setVal(f.key, items.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))} className="sm b f1" />
                  <button aria-label="Remove" onClick={() => setVal(f.key, items.filter((_, j) => j !== i))} style={{ background: "none", border: "none" }}><Icon name="x" size={13} color="#9A97AE" /></button></div>
                {it.text !== undefined && <input value={it.text} onChange={(e) => setVal(f.key, items.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)))} className="xs mut" />}
              </div>
            ))}
            <Btn size="sm" variant="ghost" icon="plus" onClick={() => setVal(f.key, [...items, { title: "New item", text: "Short description", icon: "star" }])}>Add item</Btn>
          </div>
        </Field>
      );
    }
    default:
      return null;
  }
}

function AdvancedTab({ s }: { s: Section }) {
  const { updateSection } = useEditor();
  const [open, setOpen] = useState<string | null>("layout");
  const devices: [Device, "monitor" | "tablet" | "phone", string][] = [["desktop", "monitor", "Desktop"], ["tablet", "tablet", "Tablet"], ["mobile", "phone", "Mobile"]];
  return (
    <div className="rp-b" style={{ gap: 13, overflowY: "auto" }}>
      <div className="row g8 xs" style={{ padding: "9px 10px", borderRadius: 10, background: "#FAF9FD", border: "1px solid var(--line)", color: "var(--mut)" }}><Icon name="info" size={14} />Optional settings. Most people never need these.</div>
      <Field label="Show this section on">
        <div className="row g6">{devices.map(([d, ic, l]) => (
          <button key={d} onClick={() => updateSection(s.id, (x) => { x.devices[d] = !x.devices[d]; })} className="f1 col g4" aria-pressed={s.devices[d]}
            style={{ alignItems: "center", padding: "9px 6px", borderRadius: 10, fontSize: 11, fontWeight: 600, border: `1.5px solid ${s.devices[d] ? "var(--p)" : "var(--line2)"}`, background: s.devices[d] ? "var(--p05)" : "#fff", color: s.devices[d] ? "var(--p6)" : "var(--mut)" }}>
            <Icon name={ic} size={17} />{l}
          </button>))}</div>
      </Field>
      <Accordion open={open} setOpen={setOpen} id="layout" title="Layout on each device">
        {devices.map(([d, ic, l]) => (
          <div key={d} className="row sb sm"><span className="row g6"><Icon name={ic} size={14} color="#6E6A85" />{l}</span>
            <Seg value={String(s.advanced.perRow[d])} onChange={(v) => updateSection(s.id, (x) => { x.advanced.perRow[d] = +v; })} options={(d === "desktop" ? ["2", "3", "4"] : d === "tablet" ? ["1", "2", "3"] : ["1", "2"]).map((n) => ({ value: n, label: n }))} />
          </div>))}
        <div className="xs mut">Items per row</div>
      </Accordion>
      <Accordion open={open} setOpen={setOpen} id="section" title="Section settings">
        <Field label="Section link name" hint="Lets a button jump straight to this section.">
          <TextInput prefix={`${business.domain}#`} value={s.advanced.anchor} placeholder="e.g. reviews" onChange={(v) => updateSection(s.id, (x) => { x.advanced.anchor = v.toLowerCase().replace(/[^a-z0-9-]/g, "-"); })} style={{ height: 32 }} />
        </Field>
        <div className="row sb sm"><span>Fade in when scrolling</span><Toggle on={s.advanced.fadeIn} onChange={(v) => updateSection(s.id, (x) => { x.advanced.fadeIn = v; })} /></div>
      </Accordion>
      <Accordion open={open} setOpen={setOpen} id="seo" title="SEO"><div className="row sb sm"><span>Heading level</span><Seg value="h2" onChange={() => {}} options={[{ value: "h1", label: "H1" }, { value: "h2", label: "H2" }, { value: "h3", label: "H3" }]} /></div></Accordion>
      <Accordion open={open} setOpen={setOpen} id="code" title="Custom code" pill="For experts"><TextArea rows={3} value="" placeholder="/* Custom CSS for this section */" /></Accordion>
    </div>
  );
}

function Accordion({ id, title, pill, children, open, setOpen }: { id: string; title: string; pill?: string; children?: React.ReactNode; open: string | null; setOpen: (v: string | null) => void }) {
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 12 }}>
      <button onClick={() => setOpen(open === id ? null : id)} className="row sb" style={{ width: "100%", padding: "10px 12px", fontWeight: 600, fontSize: 12.5, background: "none", border: "none" }}>
        <span className="row g6">{title}{pill && <span className="pill gr" style={{ height: 18, fontSize: 10 }}>{pill}</span>}</span><Icon name={open === id ? "chevd" : "chevr"} size={14} color="#9A97AE" />
      </button>
      {open === id && children && <div style={{ padding: "0 12px 12px" }} className="col g10">{children}</div>}
    </div>
  );
}
