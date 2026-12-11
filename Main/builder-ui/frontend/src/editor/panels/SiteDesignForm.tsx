"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Btn, toast } from "@/components/ui/primitives";
import { useEditor } from "../store";
import { AppearanceGroup } from "./AppearanceGroup";

/** Left "Design" panel: wraps the appearance options with reset and advanced site design settings. */
export function SiteDesignForm() {
  const { edit } = useEditor();
  const [adv, setAdv] = useState(false);
  return (
    <aside className="lp" style={{ overflowY: "auto" }}>
      <div className="lp-h"><div><h2>Design</h2><div className="xs mut" style={{ marginTop: 2 }}>Changes apply to the whole website</div></div></div>
      <AppearanceGroup />
      <button onClick={() => setAdv((v) => !v)} className="row sb" style={{ marginTop: 18, padding: "10px 12px", border: "1px solid var(--line)", borderRadius: 12, background: "#fff", fontWeight: 600, fontSize: 12.5 }}>
        Advanced design <Icon name={adv ? "chevd" : "chevr"} size={14} color="#9A97AE" />
      </button>
      {adv && (
        <div className="col g8" style={{ padding: "10px 4px" }}>
          <div className="row sb sm"><span>Page width</span><span className="mut">1200px</span></div>
          <div className="row sb sm"><span>Base text size</span><span className="mut">Medium</span></div>
          <div className="row sb sm"><span>Link colour</span><span className="row g6"><i style={{ width: 16, height: 16, borderRadius: 4, background: "#B08A3E", display: "block" }} />Theme accent</span></div>
        </div>
      )}
      <div className="f1" />
      <Btn size="sm" variant="ghost" icon="refresh" style={{ marginTop: 16 }} onClick={() => { edit((d) => { d.theme = { palette: "heritage", font: "playfair", button: "square" }; }); toast("Design reset to the template default"); }}>Reset to template design</Btn>
    </aside>
  );
}
