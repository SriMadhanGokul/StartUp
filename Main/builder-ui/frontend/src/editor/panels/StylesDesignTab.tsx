"use client";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { Field, Seg, ToggleRow } from "@/components/ui/primitives";
import { PALETTES } from "../registry";
import { useEditor } from "../store";
import type { Section, SectionStyle } from "../types";

/** Right panel "Style" tab for the selected section. Every change is live and undoable. */
export function StylesDesignTab({ s }: { s: Section }) {
  const { updateSection, doc } = useEditor();
  const pal = PALETTES.find((p) => p.id === doc.theme.palette) ?? PALETTES[0];
  const st = s.style;
  const up = (p: Partial<SectionStyle>) => updateSection(s.id, (x) => { Object.assign(x.style, p); });
  const swatches: [SectionStyle["bg"], string, string][] = [["light", pal.paper, "Page colour"], ["theme", pal.bg, "Soft"], ["dark", pal.ink, "Dark"], ["accent", pal.accent, "Accent"], ["white", "#ffffff", "White"]];
  const spaceIdx = { S: 0, M: 1, L: 2 }[st.space];

  return (
    <div className="rp-b" style={{ gap: 16, overflowY: "auto" }}>
      <Field label="Background" hint="Colours come from your theme so everything matches.">
        <Seg full value="colour" onChange={() => {}} options={[{ value: "colour", label: "Colour" }, { value: "image", label: "Image" }, { value: "video", label: "Video" }]} />
        <div className="row g8" style={{ marginTop: 10 }}>
          {swatches.map(([k, c, label]) => (
            <button key={k} data-tip={label} aria-label={label} onClick={() => up({ bg: k })} className={clsx("cs", st.bg === k && "on")}
              style={{ width: 28, height: 28, borderRadius: 8, border: "1px solid var(--line2)", background: c, boxShadow: st.bg === k ? "0 0 0 2px #fff,0 0 0 4px var(--p)" : undefined }} />
          ))}
        </div>
      </Field>
      <Field label="Text alignment">
        <div className="seg">
          {([["left", "align"], ["center", "alignc"]] as const).map(([v, ic]) => (
            <span key={v} className={clsx(st.align === v && "on")} onClick={() => up({ align: v })} aria-label={`Align ${v}`} style={{ width: 34, justifyContent: "center", padding: 0 }}><Icon name={ic} size={15} /></span>
          ))}
        </div>
      </Field>
      <Field label="Space above & below" right={<span className="xs mut">{["Small", "Medium", "Large"][spaceIdx]}</span>}>
        <input type="range" min={0} max={2} step={1} value={spaceIdx} onChange={(e) => up({ space: (["S", "M", "L"] as const)[+e.target.value] })} style={{ accentColor: "#7C3AED", width: "100%" }} aria-label="Space above and below" />
        <div className="row sb xs mut2"><span>Small</span><span>Medium</span><span>Large</span></div>
      </Field>
      <Field label="Heading size"><Seg full value={st.headingSize} onChange={(v) => up({ headingSize: v })} options={(["S", "M", "L", "XL"] as const).map((v) => ({ value: v, label: v }))} /></Field>
      <Field label="Image corners">
        <div className="row g8">
          {([["square", 0, "Square"], ["soft", 6, "Soft"], ["arch", "13px 13px 3px 3px", "Arch"]] as const).map(([v, r, l]) => (
            <button key={v} onClick={() => up({ corners: v })} className={clsx("opt f1", st.corners === v && "on")} style={{ padding: 8, alignItems: "center" }}>
              <span style={{ width: 26, height: 20, border: `2px solid ${st.corners === v ? "var(--p)" : "var(--mut2)"}`, borderRadius: r }} /><span className="xs">{l}</span>
            </button>
          ))}
        </div>
      </Field>
      <ToggleRow title="Thin border below section" on={st.borderBelow} onChange={(v) => up({ borderBelow: v })} />
    </div>
  );
}
