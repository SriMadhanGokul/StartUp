"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Wizard } from "@/components/Wizard";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Btn, Pill, TextArea } from "@/components/ui/primitives";
import type { GalleryTemplate } from "@/lib/template-gallery-types";

const DEFAULT_PAGES = ["Home", "About Us", "Shop / Collections", "Contact Us", "FAQ", "Gallery", "Blog", "Privacy Policy", "Terms & Conditions"];
const STORY = ["What began as a small workshop in Johari Bazaar in 1987 is today a family atelier creating bridal and heirloom jewellery for over 40,000 families. Every piece is sketched, cast and set by hand by our master karigars, using BIS-hallmarked gold and certified stones.",
  "For over 38 years our family has crafted jewellery that marks life’s biggest moments. From our Jaipur atelier, master karigars shape every piece by hand in hallmarked gold.",
  "Ivy & Gold began in 1987 with one goldsmith’s bench. Today our family designs heirloom and bridal jewellery for 40,000+ families, made by hand and built to last."];

export function ContentSetupClient({ templates }: { templates: GalleryTemplate[] }) {
  const searchParams = useSearchParams();
  const templateParam = searchParams.get("template");
  const selected = templates.find((t) => t.id === templateParam);

  const pages = selected?.pages?.length ? selected.pages.map(([, label]) => label) : DEFAULT_PAGES;
  const [written, setWritten] = useState(6);
  const [current, setCurrent] = useState<string | null>(null);
  const [reviewed, setReviewed] = useState<string[]>([]);
  const [story, setStory] = useState(0);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(STORY[0]);
  const [approved, setApproved] = useState({ heading: true, story: false });

  const activeCurrent = current && pages.includes(current) ? current : (pages[1] ?? pages[0]);
  const reviewedList = reviewed.length ? reviewed : [pages[0]];

  // Simulates AI writing the remaining pages. TODO(api): stream from POST /websites/:id/generate
  useEffect(() => {
    if (written >= pages.length) return;
    const t = setTimeout(() => setWritten((w) => w + 1), 1600);
    return () => clearTimeout(t);
  }, [written, pages.length]);

  const next = () => {
    setReviewed((r) => Array.from(new Set([...(r.length ? r : [pages[0]]), activeCurrent])));
    const i = pages.indexOf(activeCurrent);
    setCurrent(pages[Math.min(i + 1, pages.length - 1)]);
  };

  return (
    <Wizard step={4} back="/onboarding/templates" footNote={<><span className="sm mut">{reviewedList.length} of {pages.length} pages reviewed · you can review the rest later</span><Link href="/editor" className="btn">Skip to editor</Link><Btn variant="pr" iconRight="chevr" style={{ height: 40, padding: "0 20px" }} onClick={next}>Next page</Btn></>}>
      <div className="row g20" style={{ width: 1260, maxWidth: "100%", alignItems: "stretch", paddingBottom: 14 }}>
        <div className="card col" style={{ width: 290, padding: 16, flex: "none" }}>
          <div className="b md">Your pages</div>
          <div className="xs mut" style={{ margin: "3px 0 10px" }}>
            {selected ? `Template: ${selected.name}` : "AI is writing a first draft for each page"}
          </div>
          <div className="pbar" style={{ marginBottom: 12 }}><div style={{ width: `${Math.min(100, (written / pages.length) * 100)}%`, transition: "width .4s" }} /></div>
          {pages.map((p, i) => {
            const done = i < written, isCur = p === activeCurrent;
            return (
              <button key={`${p}-${i}`} disabled={!done} onClick={() => setCurrent(p)} className="row g10" style={{ padding: "9px 10px", borderRadius: 10, fontSize: 12.5, fontWeight: isCur ? 600 : 500, background: isCur ? "var(--p05)" : "none", border: isCur ? "1px solid var(--p3)" : "1px solid transparent", color: done ? "var(--ink)" : "var(--mut)", textAlign: "left" }}>
                {done ? <Icon name="checkc" size={16} color={isCur ? "#7C3AED" : "#16A34A"} /> : <Icon name="refresh" size={15} color={i === written ? "#7C3AED" : "#D6D3E0"} className={i === written ? "spin" : undefined} />}
                {p}
                <span className="xs" style={{ marginLeft: "auto", color: i === written ? "var(--p6)" : "var(--mut)" }}>{isCur ? <Pill small tone="p">Reviewing</Pill> : reviewedList.includes(p) ? "Reviewed" : done ? "Ready" : i === written ? "Writing…" : "Waiting"}</span>
              </button>
            );
          })}
        </div>
        <div className="card f1 col" style={{ padding: "20px 22px" }}>
          <div className="row sb"><div><div className="row g8"><h1>{activeCurrent}</h1><Pill tone="p" icon="sparkles">Written by AI · please review</Pill></div><div className="mut" style={{ marginTop: 4 }}>Edit anything you like. Nothing goes live until you publish.</div></div><div className="row g8"><Btn icon="languages">Translate</Btn><Btn icon="refresh" onClick={() => setText(STORY[(story + 1) % 3])}>Rewrite page</Btn></div></div>
          <div className="col g12" style={{ marginTop: 16 }}>
            <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "12px 14px" }}>
              <div className="row sb"><div className="lbl" style={{ margin: 0 }}>Page heading</div><span className="row g6"><Btn size="sm" variant="ghost" icon="refresh">Regenerate</Btn>{approved.heading && <Pill tone="ok" icon="check">Approved</Pill>}</span></div>
              <div className="serif" style={{ fontSize: 22, marginTop: 6 }}>Three generations of goldsmiths, one promise.</div>
            </div>
            <div style={{ border: "1px solid var(--p3)", borderRadius: 12, padding: "12px 14px", boxShadow: "0 0 0 3px rgba(124,58,237,.08)" }}>
              <div className="row sb"><div className="lbl" style={{ margin: 0 }}>Our story</div><span className="row g6">
                <Btn size="sm" variant="ghost" icon="type" onClick={() => setText(text.split(". ").slice(0, 2).join(". ") + ".")}>Shorter</Btn>
                <Btn size="sm" variant="ghost" icon="wand" onClick={() => setText("We’re so glad you’re here! " + text)}>More friendly</Btn>
                <Btn size="sm" variant="ghost" icon="refresh" onClick={() => { const n = (story + 1) % 3; setStory(n); setText(STORY[n]); }}>Regenerate</Btn>
              </span></div>
              {editing ? <div style={{ marginTop: 6 }}><TextArea value={text} onChange={setText} rows={4} /></div> : <div className="sm" style={{ lineHeight: 1.65, color: "var(--ink2)", marginTop: 6 }}>{text}</div>}
              <div className="row g8" style={{ marginTop: 10 }}>
                {approved.story ? <Pill tone="ok" icon="check">Approved</Pill> : <Btn size="sm" variant="pr" icon="check" onClick={() => { setApproved((a) => ({ ...a, story: true })); setEditing(false); }}>Looks good</Btn>}
                <Btn size="sm" icon="pen" onClick={() => { setEditing((e) => !e); setApproved((a) => ({ ...a, story: false })); }}>{editing ? "Done editing" : "Edit myself"}</Btn>
              </div>
            </div>
            <div className="row g12 wrap" style={{ alignItems: "stretch" }}>
              <div className="f1" style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "12px 14px", minWidth: 300 }}><div className="lbl">Key numbers</div><div className="row g8">{[["38+", "years"], ["40,000+", "families"], ["100%", "hallmarked"]].map(([a, b]) => <div key={a} className="inp f1"><b>{a}</b>&nbsp;{b}</div>)}</div></div>
              <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "12px 14px", width: 300 }}><div className="lbl">Suggested photos</div><div className="row g6">{(["f", "b", "d"] as const).map((t) => <Jewel key={t} tone={t} style={{ width: 60, height: 46, borderRadius: 7 }} />)}<span className="thumb add" style={{ width: 60, height: 46 }}><Icon name="upload" size={14} /></span></div></div>
            </div>
          </div>
        </div>
      </div>
    </Wizard>
  );
}
