"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { ConfirmDialog } from "@/components/ui/primitives";
import { SiteBlock, siteVars } from "./blocks/SiteBlocks";
import { REGISTRY } from "./registry";
import { useEditor } from "./store";

const WIDTH = { desktop: 1040, tablet: 768, mobile: 390 } as const;

/** Centre workspace: renders the real website and handles hover / select / section toolbar. */
export function Canvas() {
  const { doc, device, zoom, selectedId, select, moveSection, duplicateSection, updateSection, removeSection, set } = useEditor();
  const page = useEditor((s) => s.page());
  const wrap = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const avail = el.clientWidth - 44 - (device === "desktop" ? 0 : 40);
      setFit(Math.min(1, avail / WIDTH[device]));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [device]);

  const scale = zoom === "fit" ? fit : zoom / 100;
  const visible = page.sections.filter((s) => s.devices[device] && !s.hidden);
  const frame = device === "desktop" ? {} : { borderRadius: device === "mobile" ? 40 : 28, background: "#16122B", padding: device === "mobile" ? 10 : 14, boxShadow: "0 20px 60px rgba(40,20,90,.22)" };

  return (
    <main ref={wrap} className="canvas" style={{ overflow: "auto", display: "flex", justifyContent: "center", alignItems: "flex-start" }} onClick={() => select(null)}>
      <div style={{ zoom: scale, ...frame }}>
        <div className="frame canvas-site" style={{ width: WIDTH[device], height: "auto", minHeight: 600, borderRadius: device === "desktop" ? 12 : device === "mobile" ? 31 : 16, ...siteVars(doc) }}>
          {visible.map((s) => {
            const sel = s.id === selectedId;
            const def = REGISTRY[s.type];
            const linked = def.group === "Smart";
            return (
              <div key={s.id} className={clsx("hov-able", sel && "sel")} style={{ position: "relative", outlineOffset: -2 }} onClick={(e) => { e.stopPropagation(); select(s.id); }}>
                {sel && (
                  <div className="selbar" style={{ pointerEvents: "auto" }}>
                    <span className="seltag"><Icon name={linked ? "zap" : def.icon} size={12} />{s.name}{linked && " · from your data"}</span>
                    {s.type !== "header" && (
                      <span className="selact" style={{ marginTop: 8 }}>
                        {([
                          ["chevl", "Move up", () => moveSection(s.id, -1), { transform: "rotate(90deg)" }],
                          ["chevr", "Move down", () => moveSection(s.id, 1), { transform: "rotate(90deg)" }],
                          ["copy", "Duplicate", () => duplicateSection(s.id)],
                          ["sparkles", "Improve with AI", () => set({ aiOpen: true })],
                          ["eyeoff", "Hide section", () => updateSection(s.id, (x) => { x.hidden = true; })],
                          ["trash", "Delete", () => setConfirmDel(s.id)],
                        ] as const).map(([ic, tip, fn, st]) => (
                          <button key={tip} data-tip={tip} aria-label={tip} onClick={(e) => { e.stopPropagation(); fn(); }} style={{ background: "none", border: "none", padding: 0, display: "inline-flex" }}>
                            <Icon name={ic} size={14} style={{ width: 26, height: 26, padding: 6, borderRadius: 6, ...(st ?? {}) }} />
                          </button>
                        ))}
                      </span>
                    )}
                  </div>
                )}
                <SiteBlock s={s} ctx={{ device, doc }} />
              </div>
            );
          })}
          {!visible.length && <div className="col" style={{ alignItems: "center", padding: 80, color: "var(--mut)" }}>This page is empty. Add a section from the left panel.</div>}
        </div>
      </div>
      <ConfirmDialog open={!!confirmDel} title="Delete this section?" desc="You can undo this straight away with Ctrl+Z." onConfirm={() => confirmDel && removeSection(confirmDel)} onClose={() => setConfirmDel(null)} />
    </main>
  );
}
