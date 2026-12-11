"use client";
import { useState } from "react";
import { Wizard } from "@/components/Wizard";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Pill, TextInput } from "@/components/ui/primitives";
import { categories } from "@/lib/mock";

const BG: Record<string, string> = {
  fashion: "linear-gradient(135deg,#FCE7F3,#F9A8D4)", restaurant: "linear-gradient(135deg,#FEF3C7,#F59E0B)", grocery: "linear-gradient(135deg,#DCFCE7,#4ADE80)",
  business: "linear-gradient(135deg,#E0E7FF,#818CF8)", portfolio: "linear-gradient(135deg,#F3F4F6,#9CA3AF)", realestate: "linear-gradient(135deg,#E0F2FE,#38BDF8)",
  education: "linear-gradient(135deg,#FFEDD5,#FB923C)", agency: "linear-gradient(135deg,#1E1B4B,#6D28D9)", ecommerce: "linear-gradient(135deg,#EDE9FE,#A78BFA)",
};

export default function CategoryPage() {
  const [sel, setSel] = useState("jewellery");
  const [q, setQ] = useState("");
  return (
    <Wizard step={2} back="/onboarding/business" next="/onboarding/templates" nextLabel="Next: Choose template">
      <div className="col g16" style={{ width: 1180, maxWidth: "100%" }}>
        <div className="row sb" style={{ alignItems: "flex-end" }}><div><h1>What kind of website do you need?</h1><div className="mut" style={{ marginTop: 4 }}>This helps us show the right templates, pages and features.</div></div><TextInput icon="search" value={q} onChange={setQ} placeholder="Search, e.g. “bakery”" style={{ width: 280 }} /></div>
        <div className="row g10" style={{ padding: "11px 14px", borderRadius: 12, background: "#fff", border: "1px solid var(--p2)" }}><Icon name="sparkles" size={16} color="#7C3AED" /><span className="sm">Based on your business details, we suggest <b>Jewellery</b>.</span><span style={{ marginLeft: "auto" }}><Pill tone="p">98% match</Pill></span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 14 }}>
          {categories.filter((c) => c.name.toLowerCase().includes(q.toLowerCase())).map((c) => (
            <button key={c.key} onClick={() => setSel(c.key)} className={`opt${sel === c.key ? " on" : ""}`} style={{ padding: 0, overflow: "hidden", textAlign: "left", gap: 0 }}>
              {sel === c.key && <span className="tick" style={{ zIndex: 2 }}><Icon name="check" size={12} /></span>}
              {c.key === "jewellery" ? <Jewel kind="ring" tone="a" size={70} style={{ height: 96 }} /> : <div style={{ height: 96, background: BG[c.key] }} />}
              <span className="ic2" style={{ position: "relative", marginTop: -20, marginLeft: 12, border: "3px solid #fff", width: 40, height: 40, ...(sel === c.key ? { background: "var(--p)", color: "#fff" } : {}) }}><Icon name={c.icon} size={17} /></span>
              <div style={{ padding: "8px 13px 12px" }}><div className="b">{c.name}</div><div className="xs mut">{c.desc} · {c.count}</div></div>
            </button>
          ))}
        </div>
        <div className="row g10 sm mut">Can’t find yours? <b style={{ color: "var(--p6)" }}>Describe your business and we’ll pick the best fit</b></div>
      </div>
    </Wizard>
  );
}
