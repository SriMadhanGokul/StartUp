"use client";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Btn, Field, PageHead, TextArea, TextInput, ToggleRow, toast } from "@/components/ui/primitives";
import { business } from "@/lib/mock";

const PAGES = ["Whole website", "Home", "About Us", "Shop", "Blog", "FAQ"];

export default function SeoPage() {
  const [tab, setTab] = useState("Home");
  const [title, setTitle] = useState("Ivy & Gold – Handcrafted Gold & Diamond Jewellery");
  const [desc, setDesc] = useState("Shop BIS-hallmarked 22k gold and certified diamond jewellery, handcrafted in Jaipur since 1987. Free insured shipping and lifetime exchange.");
  const [phrase, setPhrase] = useState("gold jewellery jaipur");
  const [index, setIndex] = useState(true);
  const [fixed, setFixed] = useState<string[]>([]);
  const score = 82 + fixed.length * 6;
  const issues = [
    { id: "faq", icon: "alert" as const, color: "#D97706", t: "FAQ page has no description", d: "Google will guess one for you", ai: true },
    { id: "alt", icon: "alert" as const, color: "#D97706", t: "6 photos missing descriptions", d: "Products folder", ai: true },
    { id: "blog", icon: "info" as const, color: "#2563EB", t: "Blog title is too long", d: "72 characters, aim for under 60", ai: false },
  ];
  const bar = (n: number, max: number) => <div className="pbar" style={{ height: 4, marginTop: 6, background: "#EEECF4" }}><div style={{ width: `${Math.min(100, (n / max) * 100)}%`, background: n > max ? "var(--err)" : "var(--ok)" }} /></div>;

  return (
    <>
      <TopBar title="SEO Settings" />
      <div className="content col g16">
        <PageHead title="Get found on Google" sub="Help people find Ivy & Gold when they search online. No technical knowledge needed."
          actions={<Btn variant="ai" icon="wand" onClick={() => { setFixed(["faq", "alt"]); toast("AI fixed 2 issues. Review them before publishing"); }}>Improve all with AI</Btn>} />
        <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
          <div className="card col g12" style={{ width: 330, padding: 18 }}>
            <div className="row g16">
              <div style={{ width: 96, height: 96, borderRadius: "50%", background: `conic-gradient(var(--ok) 0 ${score}%,#E9E7F0 ${score}% 100%)`, display: "grid", placeItems: "center", flex: "none" }}>
                <div style={{ width: 78, height: 78, borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center", textAlign: "center" }}><div><div style={{ fontSize: 24, fontWeight: 800 }}>{score}</div><div className="xs mut">of 100</div></div></div>
              </div>
              <div><div className="b md">{score >= 90 ? "Excellent!" : "Good, almost there!"}</div><div className="xs mut" style={{ lineHeight: 1.5, marginTop: 3 }}>{score >= 90 ? "Your website is in great shape for Google." : `Fix ${3 - fixed.length} small things to reach an excellent score.`}</div></div>
            </div>
            <div className="divider" />
            <div className="b sm">Things to fix</div>
            {issues.map((i) => (
              <div key={i.id} className="lrow" style={{ alignItems: "flex-start", padding: "10px 0" }}>
                <Icon name={fixed.includes(i.id) ? "checkc" : i.icon} size={15} color={fixed.includes(i.id) ? "#16A34A" : i.color} />
                <div className="f1"><div className="sm b" style={fixed.includes(i.id) ? { textDecoration: "line-through", color: "var(--mut)" } : undefined}>{i.t}</div><div className="xs mut">{i.d}</div></div>
                {!fixed.includes(i.id) && (i.ai ? <Btn size="sm" variant="soft" icon="sparkles" onClick={() => setFixed((f) => [...f, i.id])}>Fix</Btn> : <Btn size="sm" onClick={() => setTab("Blog")}>Edit</Btn>)}
              </div>
            ))}
            <div className="lrow" style={{ padding: "10px 0" }}><Icon name="checkc" size={15} color="#16A34A" /><div className="f1"><div className="sm b">Sitemap sent to Google</div><div className="xs mut">Updated automatically</div></div></div>
          </div>
          <div className="card f1" style={{ overflow: "hidden", minWidth: 560 }}>
            <div className="utabs" style={{ padding: "0 16px" }}>{PAGES.map((p) => <span key={p} className={tab === p ? "on" : ""} onClick={() => setTab(p)}>{p}{p === "FAQ" && !fixed.includes("faq") && <b style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--warn)" }} />}</span>)}</div>
            <div className="row g20" style={{ padding: 18, alignItems: "flex-start", flexWrap: "wrap" }}>
              <div className="f1 col g16" style={{ minWidth: 300 }}>
                <Field label="Page title in Google" right={<span className="xs mut2">{title.length} / 60</span>} hint="The blue clickable headline people see in search results."><TextInput value={title} onChange={setTitle} />{bar(title.length, 60)}</Field>
                <Field label="Page description" right={<span className="xs mut2">{desc.length} / 160</span>}><TextArea value={desc} onChange={setDesc} />{bar(desc.length, 160)}</Field>
                <div className="frow" style={{ alignItems: "flex-start" }}>
                  <Field label="Main search phrase" hint="What would customers type into Google?"><TextInput value={phrase} onChange={setPhrase} /></Field>
                  <Field label="Page address"><TextInput prefix={`${business.domain}/`} value={tab === "Home" || tab === "Whole website" ? "" : tab.toLowerCase().replace(/ /g, "-")} /></Field>
                </div>
                <ToggleRow title="Let Google show this page" desc="Turn off for private or unfinished pages" on={index} onChange={setIndex} />
              </div>
              <div className="col g12" style={{ width: 360 }}>
                <div className="lbl" style={{ margin: 0 }}>Preview on Google</div>
                <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: "14px 16px" }}>
                  <div className="row g8"><div style={{ width: 26, height: 26, borderRadius: "50%", background: "#F7E7CE", display: "grid", placeItems: "center", fontFamily: "var(--font-playfair)", fontWeight: 600, color: "#5A3E12", fontSize: 12 }}>I</div><div><div className="xs">Ivy &amp; Gold</div><div className="xs" style={{ color: "#4D5156" }}>https://{business.domain}</div></div></div>
                  <div style={{ color: "#1A0DAB", fontSize: 16, margin: "8px 0 4px", lineHeight: 1.3 }}>{title || "Add a page title"}</div>
                  <div style={{ fontSize: 12, color: "#4D5156", lineHeight: 1.5 }}>{desc.slice(0, 160) || "Add a description"}</div>
                </div>
                <div className="lbl" style={{ margin: "4px 0 0" }}>When shared on social media</div>
                <div style={{ border: "1px solid var(--line)", borderRadius: 12, overflow: "hidden" }}><Jewel kind="neck" tone="a" size={90} style={{ height: 110 }} /><div style={{ padding: "9px 12px", background: "#F7F7F9" }}><div className="xs mut">{business.domain.toUpperCase()}</div><div className="sm b">{title}</div></div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="card row sb" style={{ padding: "12px 16px" }}><div className="row g8 sm"><Icon name="cloudcheck" size={15} color="#16A34A" />Changes saved automatically. They go live next time you publish.</div><div className="row g8"><Btn>Discard changes</Btn><Btn variant="pr" icon="rocket" onClick={() => toast("Publishing your changes…")}>Publish Changes</Btn></div></div>
      </div>
    </>
  );
}
