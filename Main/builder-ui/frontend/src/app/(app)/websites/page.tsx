import Link from "next/link";
import { TopBar } from "@/components/shell/Shells";
import { Icon } from "@/components/ui/Icon";
import { Jewel, type JewelKind, type JewelTone } from "@/components/ui/Jewel";
import { PageHead, Pill } from "@/components/ui/primitives";

const SITES = [
  { name: "Ivy & Gold Jewellery", url: "ivyandgold.com", live: true, kind: "neck", tone: "a", stats: ["12.4K visits", "326 orders", "2h ago"] },
  { name: "Ivy & Gold Bridal", url: "ivygoldbridal.lumora.site", live: false, kind: "ear", tone: "d", progress: 70 },
  { name: "Ivy & Gold Pop-up", url: "popup.ivyandgold.com", live: true, kind: "bang", tone: "f", stats: ["2.1K visits", "18 enquiries", "5 days ago"] },
] as const;

export default function WebsitesPage() {
  return (
    <>
      <TopBar title="My Websites" />
      <div className="content col g16">
        <PageHead title="My Websites" sub="3 websites · 2 live · Business plan allows 5" actions={<Link href="/onboarding" className="btn pr"><Icon name="plus" size={14} />Create New Website</Link>} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 18 }}>
          {SITES.map((s) => (
            <div key={s.name} className="card" style={{ overflow: "hidden" }}>
              <div style={{ height: 170, position: "relative", padding: "14px 14px 0", background: "#F5F3FA" }}>
                <span style={{ position: "absolute", top: 22, left: 22, zIndex: 2 }}>{s.live ? <Pill tone="ok" dot>Live</Pill> : <Pill tone="warn" dot>Draft · {"progress" in s ? s.progress : 0}% ready</Pill>}</span>
                <div style={{ background: "#fff", borderRadius: "8px 8px 0 0", height: "100%", overflow: "hidden", boxShadow: "0 4px 16px rgba(22,18,43,.08)" }}>
                  <div className="row sb" style={{ padding: "7px 10px", fontSize: 9 }}><b className="serif">{s.name.replace(" Jewellery", "")}</b><span className="mut2">— — —</span></div>
                  <Jewel kind={s.kind as JewelKind} tone={s.tone as JewelTone} size={70} style={{ height: 120 }} />
                </div>
              </div>
              <div style={{ padding: "14px 16px" }}>
                <div className="b md">{s.name}</div>
                <div className="xs row g4" style={{ color: s.live ? "var(--p6)" : "var(--mut)", fontWeight: 600, marginTop: 3 }}><Icon name={s.live ? "globe" : "layers"} size={12} />{s.url}</div>
                {"stats" in s ? <div className="row g12 xs mut" style={{ margin: "10px 0 12px" }}>{s.stats.map((t) => <span key={t}>{t}</span>)}</div>
                  : <div style={{ margin: "12px 0 13px" }}><div className="row sb xs"><span className="mut">Setup progress</span><b>7 of 10 pages ready</b></div><div className="pbar" style={{ marginTop: 6 }}><div style={{ width: "70%" }} /></div></div>}
                <div className="row g8"><Link href="/editor" className="btn sm pr f1" style={{ justifyContent: "center" }}><Icon name="pen" size={13} />{s.live ? "Edit" : "Continue editing"}</Link><Link href={s.live ? "/dashboard" : "/publishing"} className="btn sm f1" style={{ justifyContent: "center" }}><Icon name={s.live ? "home" : "rocket"} size={13} />{s.live ? "Dashboard" : "Publish"}</Link></div>
              </div>
            </div>
          ))}
          <Link href="/onboarding" className="col" style={{ border: "1.5px dashed var(--p3)", background: "var(--p05)", borderRadius: 16, alignItems: "center", justifyContent: "center", gap: 10, color: "var(--p6)", textAlign: "center", minHeight: 230 }}>
            <span className="ic2" style={{ width: 48, height: 48, borderRadius: 14, background: "#fff", boxShadow: "var(--sh)" }}><Icon name="plus" size={22} /></span>
            <div className="b md">Create a new website</div><div className="xs mut" style={{ maxWidth: 240 }}>Start with AI, a template or copy one of your websites</div>
          </Link>
        </div>
        <div className="card row g16" style={{ padding: "18px 20px", background: "linear-gradient(120deg,#fff 50%,#F5F0FF)" }}>
          <span className="ic2" style={{ width: 52, height: 52, borderRadius: 14, background: "var(--p)", color: "#fff" }}><Icon name="sparkles" size={24} /></span>
          <div className="f1"><div className="b md">Your Bridal website is almost ready</div><div className="sm mut" style={{ marginTop: 3, lineHeight: 1.5 }}>AI found 3 things left to finish: FAQ answers, a Privacy Policy and product prices for 4 items.</div></div>
          <Link href="/editor#ai" className="btn pr"><Icon name="wand" size={14} />Finish with AI</Link>
        </div>
      </div>
    </>
  );
}
