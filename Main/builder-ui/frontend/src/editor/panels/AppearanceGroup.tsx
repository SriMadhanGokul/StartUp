"use client";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { FONTS, PALETTES } from "../registry";
import { useEditor } from "../store";
import type { Theme } from "../types";

const Label = ({ children }: { children: React.ReactNode }) =>
  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--mut2)", letterSpacing: ".07em", textTransform: "uppercase", margin: "16px 0 8px" }}>{children}</div>;

/** Site-wide look: colour theme, fonts and button shape. Changes apply to every page. */
export function AppearanceGroup() {
  const { doc, edit } = useEditor();
  const t = doc.theme;
  const setT = (p: Partial<Theme>) => edit((d) => { Object.assign(d.theme, p); });
  return (
    <div>
      <Label>Colour theme</Label>
      <div className="col g6">
        {PALETTES.map((p) => (
          <button key={p.id} onClick={() => setT({ palette: p.id })} className="row g10"
            style={{ padding: "9px 10px", border: `1.5px solid ${t.palette === p.id ? "var(--p)" : "var(--line)"}`, background: t.palette === p.id ? "var(--p05)" : "#fff", borderRadius: 12, textAlign: "left" }}>
            <span className="row" style={{ paddingLeft: 5 }}>{[p.accent, p.ink, p.bg, p.deep].map((c) => <i key={c} style={{ width: 20, height: 20, borderRadius: "50%", marginLeft: -5, border: "2px solid #fff", background: c, display: "block" }} />)}</span>
            <span className={clsx("sm f1", t.palette === p.id && "b")}>{p.name}</span>
            {t.palette === p.id && <Icon name="checkc" size={16} color="#7C3AED" />}
          </button>
        ))}
        <button className="xs b" style={{ color: "var(--p6)", margin: "2px 0 0 4px", background: "none", border: "none", textAlign: "left" }}>+ Create my own colours</button>
      </div>
      <Label>Fonts</Label>
      <div className="col g6">
        {FONTS.map((f) => (
          <button key={f.id} onClick={() => setT({ font: f.id })} style={{ padding: "10px 12px", border: `1.5px solid ${t.font === f.id ? "var(--p)" : "var(--line)"}`, background: t.font === f.id ? "var(--p05)" : "#fff", borderRadius: 12, textAlign: "left" }}>
            <div className={f.serif ? "serif" : ""} style={{ fontSize: f.serif ? 17 : 16, fontWeight: f.serif ? 500 : 700, letterSpacing: f.serif ? 0 : "-.02em" }}>{f.name}</div>
            <div className="xs mut">{f.desc}</div>
          </button>
        ))}
      </div>
      <Label>Buttons</Label>
      <div className="row g6">
        {(["square", "rounded", "pill"] as const).map((b) => (
          <button key={b} onClick={() => setT({ button: b })} className="f1"
            style={{ height: 32, background: "#231C17", color: "#fff", border: "none", borderRadius: b === "pill" ? 99 : b === "rounded" ? 8 : 2, fontSize: 11, fontWeight: 600, outline: t.button === b ? "2px solid var(--p)" : undefined, outlineOffset: 2, textTransform: "capitalize" }}>{b}</button>
        ))}
      </div>
    </div>
  );
}
