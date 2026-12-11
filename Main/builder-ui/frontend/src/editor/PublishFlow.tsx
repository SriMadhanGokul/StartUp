"use client";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Btn, Modal, toast } from "@/components/ui/primitives";
import { business } from "@/lib/mock";
import { useEditor } from "./store";

/** Publish dialog → progress → success. TODO(api): POST /websites/:id/publish and stream progress. */
export function PublishFlow() {
  const { publishStep, set, doc, edit } = useEditor();
  const [pct, setPct] = useState(0);
  const missing = doc.pages.filter((p) => p.kind === "static" && !p.seoDescription);
  const drafts = doc.pages.filter((p) => p.status === "draft");

  useEffect(() => {
    if (publishStep !== "publishing") return;
    let v = 0;
    const t = setInterval(() => {
      v += 18;
      setPct(Math.min(v, 100));
      if (v >= 100) {
        clearInterval(t);
        edit((d) => { d.pages.forEach((p) => { p.status = "published"; }); });
        set({ publishStep: "done" });
      }
    }, 280);
    return () => clearInterval(t);
  }, [publishStep, set, edit]);

  const close = () => { set({ publishStep: null }); setPct(0); };
  return (
    <Modal open={!!publishStep} onClose={publishStep === "publishing" ? () => {} : close} width={publishStep === "done" ? 420 : 460}>
      {publishStep === "confirm" && (
        <>
          <div style={{ padding: "22px 24px 6px" }}>
            <div className="row sb"><span className="ic2" style={{ width: 44, height: 44, borderRadius: 12 }}><Icon name="rocket" size={20} /></span><Btn variant="ghost" iconOnly icon="x" tip="Close" onClick={close} /></div>
            <h2 style={{ fontSize: 19, marginTop: 14 }}>Ready to publish?</h2>
            <div className="sm mut" style={{ marginTop: 4, lineHeight: 1.5 }}>Your changes will go live at <b style={{ color: "var(--ink)" }}>{business.domain}</b>. You can restore the previous version any time.</div>
          </div>
          <div style={{ padding: "8px 24px" }}>
            {[["All pages have content", true], ["Looks good on phones and tablets", true], ["Secure connection (SSL) is active", true]].map(([t]) => <div key={t as string} className="row g10 sm" style={{ padding: "8px 0" }}><Icon name="checkc" size={17} color="#16A34A" />{t}</div>)}
            {missing.length > 0 && <div className="row g10 sm" style={{ padding: "8px 0" }}><Icon name="alert" size={17} color="#D97706" /><span className="f1">{missing.length} page{missing.length > 1 ? "s have" : " has"} no Google description</span><button className="xs b" style={{ color: "var(--p6)", background: "none", border: "none" }} onClick={() => { edit((d) => d.pages.forEach((p) => { if (!p.seoDescription) p.seoDescription = `${p.name} at Ivy & Gold Jewellery, handcrafted in Jaipur since 1987.`; })); toast("Descriptions added. Review them in Pages"); }}>Fix with AI</button></div>}
            <div className="row g10" style={{ marginTop: 8, padding: "10px 12px", background: "#FAF9FD", borderRadius: 10, border: "1px solid var(--line)" }}><Icon name="files" size={15} color="#6E6A85" /><div className="sm f1"><b>{drafts.length || 1} page{drafts.length === 1 ? "" : "s"} changed</b> <span className="mut">· {(drafts.length ? drafts : [doc.pages[0]]).map((p) => p.name).join(", ")}</span></div></div>
          </div>
          <div className="row g8" style={{ padding: "16px 24px 22px", justifyContent: "flex-end" }}><Btn onClick={close}>Not yet</Btn><Btn variant="pr" icon="rocket" onClick={() => set({ publishStep: "publishing" })}>Publish now</Btn></div>
        </>
      )}
      {publishStep === "publishing" && (
        <div className="row g12" style={{ padding: "22px 24px" }}>
          <Icon name="refresh" size={22} color="#7C3AED" className="spin" />
          <div className="f1"><div className="b">Publishing your website…</div><div className="pbar" style={{ marginTop: 8 }}><div style={{ width: `${pct}%`, transition: "width .25s" }} /></div><div className="xs mut" style={{ marginTop: 6 }}>{pct < 40 ? "Saving pages · step 1 of 3" : pct < 80 ? "Optimising images · step 2 of 3" : "Going live · step 3 of 3"}</div></div>
        </div>
      )}
      {publishStep === "done" && (
        <div style={{ padding: "26px 26px 22px", textAlign: "center" }}>
          <div style={{ width: 68, height: 68, borderRadius: "50%", background: "var(--okbg)", margin: "0 auto", display: "grid", placeItems: "center" }}><div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--ok)", display: "grid", placeItems: "center", color: "#fff" }}><Icon name="check" size={26} /></div></div>
          <h2 style={{ fontSize: 19, marginTop: 14 }}>Your website is live! 🎉</h2><div className="sm mut" style={{ marginTop: 4 }}>Published just now</div>
          <div className="inp" style={{ margin: "16px 0 12px", justifyContent: "space-between", background: "#FAF9FD" }}><span className="row g6" style={{ color: "var(--p6)", fontWeight: 600 }}><Icon name="lock" size={13} color="#16A34A" />{business.domain}</span><button className="row g4 xs b" style={{ color: "var(--p6)", background: "none", border: "none" }} onClick={() => { navigator.clipboard?.writeText(`https://${business.domain}`); toast("Link copied"); }}><Icon name="copy" size={13} />Copy</button></div>
          <div className="row g8"><Btn className="f1" icon="msg" style={{ justifyContent: "center" }} onClick={close}>Close</Btn><Btn className="f1" variant="pr" icon="ext" style={{ justifyContent: "center" }} onClick={() => { close(); window.open("/preview", "_blank"); }}>View Live Site</Btn></div>
        </div>
      )}
    </Modal>
  );
}
