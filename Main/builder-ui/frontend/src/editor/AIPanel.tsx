"use client";
import { useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Btn, Checkbox, TextInput, toast } from "@/components/ui/primitives";
import { suggestFaqs } from "@/lib/ai";
import { useEditor } from "./store";

type Msg = { from: "me" | "ai"; text: string; faqs?: { title: string; text: string; on: boolean }[] };

/** AI Assistant side panel. Suggestions are previews; nothing changes until Apply. */
export function AIPanel() {
  const { set, edit, pageId, doc, selectPage } = useEditor();
  const page = useEditor((s) => s.page());
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);

  const askFaqs = async (prompt = "Add questions customers usually ask a jewellery shop") => {
    setMsgs((m) => [...m, { from: "me", text: prompt }]);
    setBusy(true);
    const faqs = await suggestFaqs();
    setBusy(false);
    setMsgs((m) => [...m, { from: "ai", text: `${faqs.length} new questions, ready for your review`, faqs: faqs.map((f) => ({ ...f, on: true })) }]);
  };
  const apply = (i: number) => {
    const m = msgs[i];
    const chosen = m.faqs!.filter((f) => f.on);
    const target = page.sections.find((s) => s.type === "faq") ? pageId : "faq";
    edit((d) => {
      const p = d.pages.find((x) => x.id === target)!;
      const sec = p.sections.find((s) => s.type === "faq");
      if (sec && Array.isArray(sec.content.items)) (sec.content.items as { title: string; text: string }[]).push(...chosen.map(({ title, text }) => ({ title, text })));
    });
    if (target !== pageId) selectPage(target);
    setMsgs((all) => all.map((x, j) => (j === i ? { ...x, faqs: undefined, text: `Added ${chosen.length} questions to your FAQ.` } : x)));
    toast(`${chosen.length} questions added`);
  };
  const quick: [IconName, string, () => void][] = [
    ["help", "Suggest FAQs", () => askFaqs()],
    ["search", "Improve SEO", () => { set({ panel: "pages" }); toast("Open a page to see SEO suggestions"); }],
    ["languages", "Translate page", () => toast("Translation to Hindi is being prepared")],
    ["checkc", "Review page", () => setMsgs((m) => [...m, { from: "ai", text: `I checked “${page.name}”. ${doc.pages.filter((p) => !p.seoDescription).length || "No"} pages are missing a Google description, and 2 FAQ answers are very short.` }])],
  ];

  return (
    <aside style={{ width: 380, background: "#fff", borderLeft: "1px solid var(--line)", display: "flex", flexDirection: "column", flex: "none" }}>
      <div className="row sb" style={{ padding: "14px 16px", borderBottom: "1px solid var(--line)" }}>
        <div className="row g10"><span className="ic2" style={{ background: "var(--p)", color: "#fff" }}><Icon name="sparkles" size={17} /></span><div><div className="b md">AI Assistant</div><div className="xs mut">Working on: {page.name}</div></div></div>
        <Btn variant="ghost" size="sm" iconOnly icon="x" tip="Close" onClick={() => set({ aiOpen: false })} />
      </div>
      <div className="f1 col g12" style={{ padding: "14px 16px", overflowY: "auto" }}>
        <div className="xs b mut2" style={{ letterSpacing: ".06em" }}>QUICK ACTIONS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {quick.map(([ic, l, fn]) => <button key={l} onClick={fn} className="row g8" style={{ padding: "9px 11px", border: "1px solid var(--line)", borderRadius: 10, fontSize: 12, fontWeight: 600, color: "var(--ink2)", background: "#fff" }}><Icon name={ic} size={14} color="#7C3AED" />{l}</button>)}
        </div>
        {msgs.map((m, i) => m.from === "me"
          ? <div key={i} style={{ background: "#F3F2F8", alignSelf: "flex-end", maxWidth: "85%", padding: "10px 12px", borderRadius: 12, fontSize: 12.5, lineHeight: 1.55 }}>{m.text}</div>
          : (
            <div key={i} style={{ background: "var(--p05)", border: "1px solid var(--p2)", padding: "10px 12px", borderRadius: 12, fontSize: 12.5, lineHeight: 1.55 }}>
              <div className="row g6 xs b" style={{ color: "var(--p6)", marginBottom: 6 }}><Icon name="sparkles" size={12} />{m.text}</div>
              {m.faqs && (
                <>
                  <div className="col g8">{m.faqs.map((f, j) => (
                    <div key={j} className="row g8" style={{ alignItems: "flex-start" }}>
                      <Checkbox on={f.on} onChange={(v) => setMsgs((all) => all.map((x, k) => (k === i ? { ...x, faqs: x.faqs!.map((y, l) => (l === j ? { ...y, on: v } : y)) } : x)))} />
                      <div><b>{f.title}</b><div className="xs mut">{f.text}</div></div>
                    </div>))}</div>
                  <div className="row g6" style={{ marginTop: 12 }}>
                    <Btn size="sm" variant="pr" icon="check" onClick={() => apply(i)}>Apply {m.faqs.filter((f) => f.on).length}</Btn>
                    <Btn size="sm" icon="refresh" onClick={() => askFaqs("Suggest different questions")}>Regenerate</Btn>
                    <Btn size="sm" variant="ghost" onClick={() => setMsgs((all) => all.filter((_, k) => k !== i))}>Discard</Btn>
                  </div>
                </>
              )}
            </div>
          ))}
        {busy && <div className="skel" style={{ height: 80 }} />}
        <div className="row g8 xs" style={{ padding: "9px 10px", borderRadius: 10, background: "#F0FDF4", color: "#166534" }}><Icon name="shield" size={14} />AI never changes your website until you press Apply.</div>
      </div>
      <form style={{ padding: "12px 16px", borderTop: "1px solid var(--line)" }} onSubmit={(e) => { e.preventDefault(); if (q.trim()) { askFaqs(q.trim()); setQ(""); } }}>
        <div className="row g8"><TextInput value={q} onChange={setQ} placeholder="Ask AI to write or change something…" className="f1" style={{ height: 42 }} /><button type="submit" className="btn icon pr" aria-label="Send"><Icon name="chevr" size={15} /></button></div>
        <div className="xs mut2" style={{ marginTop: 6 }}>740 AI credits left this month</div>
      </form>
    </aside>
  );
}
