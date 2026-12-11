"use client";
import { useMemo, useState } from "react";
import { AdminPage } from "@/components/admin";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Btn, Checkbox, DataTable, Field, Pill, Seg, toast } from "@/components/ui/primitives";
import { REGISTRY } from "@/editor/registry";
import { templates } from "@/lib/mock";

const INITIAL = `{
  "id": "maison",
  "version": "2.4.0",
  "category": "jewellery",
  "theme": { "palette": "heritage", "fonts": ["Playfair Display", "Plus Jakarta Sans"] },
  "pages": [
    { "type": "home", "sections": [
      { "component": "hero", "variant": "arch" },
      { "component": "features" },
      { "component": "products", "source": "products.featured" }
    ]},
    { "type": "contact", "sections": [{ "component": "contact" }] },
    { "type": "privacy", "sections": [{ "component": "legal" }] },
    { "type": "product", "dynamic": true, "sections": [{ "component": "productInfo" }] }
  ]
}`;

type Check = { ok: boolean; warn?: boolean; text: string };

/** Validates a template file against the component registry — admins add templates without code changes. */
function validate(src: string): { valid: boolean; checks: Check[] } {
  let json: { pages?: { type: string; sections?: { component: string }[] }[] };
  try { json = JSON.parse(src); } catch (e) { return { valid: false, checks: [{ ok: false, text: `The file isn’t valid JSON: ${(e as Error).message}` }] }; }
  const comps = (json.pages ?? []).flatMap((p) => (p.sections ?? []).map((s) => s.component));
  const unknown = comps.filter((c) => !(c in REGISTRY));
  const types = (json.pages ?? []).map((p) => p.type);
  const missing = ["home", "contact", "privacy"].filter((t) => !types.includes(t));
  return {
    valid: !unknown.length && !missing.length,
    checks: [
      unknown.length ? { ok: false, text: `Unknown components: ${unknown.join(", ")}` } : { ok: true, text: `All ${comps.length} components exist in the registry` },
      missing.length ? { ok: false, text: `Missing required pages: ${missing.join(", ")}` } : { ok: true, text: "Required pages present (Home, Contact, Privacy)" },
      { ok: true, warn: true, text: "2 images over 1 MB, will be auto-compressed" },
    ],
  };
}

export default function TemplatesAdmin() {
  const [sel, setSel] = useState("maison");
  const [src, setSrc] = useState(INITIAL);
  const [plan, setPlan] = useState<"free" | "premium">("free");
  const v = useMemo(() => validate(src), [src]);
  const pages = [["Home", 9], ["About Us", 5], ["Shop / Collections", 3], ["Product Details", 5], ["Contact Us", 3], ["Gallery", 2], ["FAQ", 2], ["Blog", 2], ["Blog Post", 3], ["Privacy Policy", 1], ["Terms & Conditions", 1]] as const;
  const t = templates.find((x) => x.id === sel) ?? templates[0];
  return (
    <AdminPage title="Template Management" sub="Add and update templates without code changes" actions={<><Btn icon="upload">Import template file</Btn><Btn variant="pr" icon="plus">New Template</Btn></>}>
      <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
        <div className="card col g4" style={{ width: 270, padding: 12 }}>
          {templates.map((x) => (
            <button key={x.id} onClick={() => setSel(x.id)} className="row g10" style={{ padding: "9px 10px", borderRadius: 10, textAlign: "left", background: sel === x.id ? "var(--p05)" : "none", border: `1px solid ${sel === x.id ? "var(--p3)" : "transparent"}` }}>
              <Jewel tone={x.tone} style={{ width: 46, height: 32, borderRadius: 6 }} /><div className="f1"><div className="b sm">{x.name}</div><div className="xs mut">{x.meta.split("·")[0]}</div></div>{x.id === "orbit" ? <Pill>Draft</Pill> : <Pill tone="ok">Live</Pill>}
            </button>
          ))}
        </div>
        <div className="card sect col g12 f1" style={{ minWidth: 380 }}>
          <div className="row sb"><div className="row g10"><Jewel tone={t.tone} style={{ width: 64, height: 44, borderRadius: 8 }} /><div><div className="row g8"><h2 style={{ fontSize: 17 }}>{t.name}</h2><Pill tone="ok" dot>Live</Pill></div><div className="xs mut">v2.4 · 3,412 websites</div></div></div><div className="row g8"><Btn iconOnly icon="eye" tip="Preview" onClick={() => window.open("/onboarding/preview", "_blank")} /><Btn variant="pr" icon="check" disabled={!v.valid} onClick={() => toast("Saved as v2.5.0. Websites can update when they’re ready")}>Save version</Btn></div></div>
          <div className="frow"><Field label="Category"><label className="inp"><select defaultValue="Jewellery"><option>Jewellery</option><option>Fashion</option><option>Restaurant</option></select></label></Field><Field label="Plan"><Seg full value={plan} onChange={setPlan} options={[{ value: "free", label: "Free" }, { value: "premium", label: "Premium" }]} /></Field></div>
          <Field label="Pages included"><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 24 }}>{pages.map(([p, n]) => <div key={p} className="row g8 sm" style={{ padding: "6px 0" }}><Checkbox on />{p}{(p === "Product Details" || p === "Blog Post") && <Pill small tone="p">Smart</Pill>}<span className="xs mut" style={{ marginLeft: "auto" }}>{n} sections</span></div>)}</div></Field>
        </div>
        <div className="card sect col g10" style={{ width: 420 }}>
          <div className="row sb"><h2>Template file</h2>{v.valid ? <Pill tone="ok">Valid</Pill> : <Pill tone="err">Has problems</Pill>}</div>
          <textarea value={src} onChange={(e) => setSrc(e.target.value)} spellCheck={false} aria-label="Template JSON" className="code" style={{ background: "#16122B", color: "#E4E0F5", borderRadius: 12, padding: 14, lineHeight: 1.6, height: 320, resize: "vertical", width: "100%" }} />
          <div className="col g6 xs">{v.checks.map((c) => <div key={c.text} className="row g6"><Icon name={!c.ok ? "x" : c.warn ? "alert" : "checkc"} size={14} color={!c.ok ? "#DC2626" : c.warn ? "#D97706" : "#16A34A"} />{c.text}</div>)}</div>
        </div>
      </div>
      <DataTable toolbar={<div className="row sb" style={{ padding: "12px 16px" }}><h2>Version history · {t.name}</h2><span className="xs mut">Websites keep their version until the owner chooses to update</span></div>} head={["Version", "Changes", "Published by", "Date", "Websites on it", ""]} rows={[
        [<span key="v" className="row g6"><span className="code b">v2.4.0</span><Pill tone="ok">Current</Pill></span>, "New arch hero variant, faster product grid", "Sara Kim", "4 Nov 2026", <b key="w">2,980</b>, <Btn key="b" size="sm">Compare</Btn>],
        [<span key="v" className="code b">v2.3.1</span>, "Fixed mobile menu spacing", "Leo Grant", "12 Oct 2026", <b key="w">432</b>, <Btn key="b" size="sm" onClick={() => toast("Rolled back to v2.3.1 for new websites")}>Roll back</Btn>],
      ]} />
    </AdminPage>
  );
}
