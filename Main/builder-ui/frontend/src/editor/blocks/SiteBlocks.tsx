"use client";
import { Icon } from "@/components/ui/Icon";
import { Jewel, type JewelKind, type JewelTone } from "@/components/ui/Jewel";
import { inr, posts, products } from "@/lib/mock";
import type { ButtonItem, Device, ListItem, MenuItem, Section, SiteDoc } from "../types";
import { PALETTES } from "../registry";

export type BlockCtx = { device: Device; doc: SiteDoc; onNavigate?: (target: string) => void };

const str = (v: unknown, d = "") => (typeof v === "string" ? v : d);
const list = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : []);
const img = (v: string) => { const [k, t] = v.split(":"); return { kind: k as JewelKind, tone: (t || "a") as JewelTone }; };

export function siteVars(doc: SiteDoc): React.CSSProperties {
  const p = PALETTES.find((x) => x.id === doc.theme.palette) ?? PALETTES[0];
  const radius = doc.theme.button === "pill" ? "99px" : doc.theme.button === "rounded" ? "8px" : "2px";
  return {
    ["--acc" as string]: p.accent, ["--sink" as string]: p.ink, ["--sbg" as string]: p.bg, ["--sdeep" as string]: p.deep,
    ["--spaper" as string]: p.paper, ["--sbtn" as string]: radius,
    ["--shead" as string]: doc.theme.font === "playfair" ? "var(--font-playfair), Georgia, serif" : "var(--font-jakarta), sans-serif",
    background: p.paper, color: "#2B2420", fontFamily: "var(--font-jakarta), sans-serif",
  };
}

const H = ({ children, size = 22, style }: { children: React.ReactNode; size?: number; style?: React.CSSProperties }) =>
  <div style={{ fontFamily: "var(--shead)", fontSize: size, lineHeight: 1.15, color: "var(--sink)", fontWeight: 500, ...style }}>{children}</div>;
const Eyebrow = ({ children }: { children: React.ReactNode }) =>
  children ? <div style={{ fontSize: 10, letterSpacing: ".18em", color: "var(--acc)", fontWeight: 700, marginBottom: 8 }}>{children}</div> : null;
function SBtn({ b }: { b: ButtonItem }) {
  return b.style === "solid"
    ? <span style={{ background: "var(--sink)", color: "#fff", fontSize: 11.5, fontWeight: 600, padding: "10px 18px", borderRadius: "var(--sbtn)", whiteSpace: "nowrap" }}>{b.label}</span>
    : <span style={{ border: "1px solid var(--sink)", color: "var(--sink)", fontSize: 11.5, fontWeight: 600, padding: "9px 18px", borderRadius: "var(--sbtn)", whiteSpace: "nowrap" }}>{b.label}</span>;
}

function bgFor(s: Section) {
  switch (s.style.bg) {
    case "theme": return "var(--sbg)";
    case "dark": return "var(--sink)";
    case "accent": return "var(--acc)";
    case "white": return "#fff";
    default: return "var(--spaper)";
  }
}
const pad = (s: Section) => ({ S: 16, M: 24, L: 36 })[s.style.space];
const hs = (s: Section, base: number) => Math.round(base * ({ S: 0.75, M: 0.88, L: 1, XL: 1.18 })[s.style.headingSize]);
const cols = (s: Section, d: Device) => s.advanced.perRow[d];

export function SiteBlock({ s, ctx }: { s: Section; ctx: BlockCtx }) {
  const { device } = ctx;
  const narrow = device !== "desktop";
  const c = s.content;
  const dark = s.style.bg === "dark";
  const base: React.CSSProperties = { background: bgFor(s), padding: `${pad(s)}px ${narrow ? 18 : 30}px`, textAlign: s.style.align, borderBottom: s.style.borderBelow ? "1px solid #F0E9DF" : undefined, color: dark ? "#F2E8D0" : undefined };

  switch (s.type) {
    case "header": {
      const menu = ctx.doc.menus.main;
      return (
        <div style={{ height: 52, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${narrow ? 16 : 30}px`, borderBottom: "1px solid #F0E9DF", background: "var(--spaper)" }}>
          {narrow && <Icon name="menu" size={17} />}
          <div style={{ fontFamily: "var(--shead)", fontSize: 19, fontWeight: 600 }}>{str(c.logoText)}</div>
          {!narrow && <Menu items={menu} style={ctx.doc.menus.style} onNavigate={ctx.onNavigate} />}
          <div className="row g12" style={{ color: "#2B2420" }}>{c.showSearch !== false && <Icon name="search" size={15} />}{!narrow && <Icon name="heart" size={15} />}{c.showCart !== false && <Icon name="bag" size={15} />}</div>
        </div>
      );
    }
    case "hero": {
      const imgs = list<string>(c.images).map(img);
      const arch = s.style.corners === "arch" ? "120px 120px 6px 6px" : s.style.corners === "soft" ? 12 : 0;
      return (
        <section style={{ ...base, display: "flex", flexDirection: narrow ? "column" : "row", gap: 24, padding: `${pad(s) + 8}px ${narrow ? 18 : 30}px` }}>
          <div style={{ flex: 1.05, paddingTop: narrow ? 0 : 22, order: narrow ? 2 : 0 }}>
            <Eyebrow>{str(c.eyebrow)}</Eyebrow>
            <H size={hs(s, narrow ? 26 : 33)} style={{ color: dark ? "#F7EEDF" : undefined }}>{str(c.title)}</H>
            <p style={{ fontSize: 12.5, lineHeight: 1.6, color: dark ? "#BFAF9C" : "#6B5E52", margin: "14px 0 18px", maxWidth: 360, marginInline: s.style.align === "center" ? "auto" : undefined }}>{str(c.text)}</p>
            <div className="row g10 wrap" style={{ justifyContent: s.style.align === "center" ? "center" : undefined }}>{list<ButtonItem>(c.buttons).map((b, i) => <SBtn key={i} b={b} />)}</div>
            {!narrow && <div className="row g16" style={{ marginTop: 22, fontSize: 10.5, color: "#7A6C5E" }}><span className="row g4"><Icon name="shield" size={13} />BIS Hallmarked</span><span className="row g4"><Icon name="truck" size={13} />Free insured shipping</span><span className="row g4"><Icon name="refresh" size={13} />30-day returns</span></div>}
          </div>
          <div style={{ flex: 1, position: "relative", height: narrow ? 220 : 270 }}>
            {imgs[0] && <Jewel {...imgs[0]} size={narrow ? 170 : 230} style={{ position: "absolute", right: narrow ? 0 : 30, left: narrow ? 0 : undefined, top: 0, height: "100%", width: narrow ? "auto" : 240, borderRadius: arch }} />}
            {imgs[1] && !narrow && <Jewel {...imgs[1]} size={110} style={{ position: "absolute", left: 0, bottom: 6, width: 130, height: 150, borderRadius: 6, border: "5px solid var(--spaper)" }} />}
          </div>
        </section>
      );
    }
    case "features":
      return (
        <section style={{ background: bgFor(s), display: "grid", gridTemplateColumns: `repeat(${narrow ? 2 : 4},1fr)`, borderTop: "1px solid #F0E9DF", borderBottom: "1px solid #F0E9DF" }}>
          {list<ListItem>(c.items).map((it, i) => (
            <div key={i} style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 3, borderRight: "1px solid #F0E9DF" }}>
              <Icon name={it.icon ?? "star"} size={18} color="var(--acc)" /><b style={{ fontSize: 11.5, marginTop: 4 }}>{it.title}</b><span style={{ fontSize: 10.5, color: "#8A7C6E" }}>{it.text}</span>
            </div>
          ))}
        </section>
      );
    case "products": {
      const items = products.filter((p) => p.featured).slice(0, 4);
      const n = Math.min(cols(s, device), device === "mobile" ? 2 : 4);
      return (
        <section style={base}>
          <div className="row sb" style={{ alignItems: "flex-end", marginBottom: 14 }}><div><Eyebrow>{str(c.eyebrow)}</Eyebrow><H size={hs(s, 22)}>{str(c.title)}</H></div><span style={{ fontSize: 11, borderBottom: "1px solid #2B2420" }}>View all</span></div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${n},1fr)`, gap: 14, textAlign: "left" }}>
            {items.map((p) => (
              <div key={p.id} className="s-card"><Jewel kind={p.kind} tone={p.tone} size={90} style={{ height: 130, borderRadius: s.style.corners === "square" ? 0 : 4 }} /><b>{p.name}</b>{c.showPrice !== false && <span>{inr(p.salePrice ?? p.price)}</span>}</div>
            ))}
          </div>
        </section>
      );
    }
    case "about": {
      const im = list<string>(c.images).map(img)[0];
      return (
        <section style={{ ...base, display: "flex", flexDirection: narrow ? "column" : "row", gap: 26, alignItems: "center" }}>
          <div className="f1"><Eyebrow>{str(c.eyebrow)}</Eyebrow><H size={hs(s, 28)}>{str(c.title)}</H><p className="s-p" style={{ margin: "12px 0 16px", maxWidth: 400 }}>{str(c.text)}</p><div className="row g10">{list<ButtonItem>(c.buttons).map((b, i) => <SBtn key={i} b={b} />)}</div></div>
          {im && <Jewel {...im} size={160} style={{ width: narrow ? "100%" : 300, height: 220, borderRadius: s.style.corners === "square" ? 0 : 6 }} />}
        </section>
      );
    }
    case "stats":
      return (
        <section style={{ background: bgFor(s), display: "grid", gridTemplateColumns: `repeat(${narrow ? 1 : 3},1fr)`, borderTop: "1px solid #F0E9DF", borderBottom: "1px solid #F0E9DF" }}>
          {list<ListItem>(c.items).map((it, i) => <div key={i} style={{ padding: "18px 30px", borderRight: "1px solid #F0E9DF" }}><H size={26}>{it.title}</H><span style={{ fontSize: 11, color: "#8A7C6E" }}>{it.text}</span></div>)}
        </section>
      );
    case "testimonials":
      return (
        <section style={base}>
          <H size={hs(s, 22)} style={{ marginBottom: 14, textAlign: s.style.align }}>{str(c.title)}</H>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${narrow ? 1 : 3},1fr)`, gap: 12, textAlign: "left" }}>
            {list<ListItem>(c.items).map((it, i) => <div key={i} style={{ background: "#fff", border: "1px solid #F0E9DF", borderRadius: 6, padding: 14 }}><div style={{ color: "#F59E0B", fontSize: 11 }}>★★★★★</div><p className="s-p" style={{ margin: "6px 0 8px" }}>“{it.text}”</p><b style={{ fontSize: 11.5 }}>{it.title}</b></div>)}
          </div>
        </section>
      );
    case "gallery": {
      const imgs = list<string>(c.images).map(img);
      return (
        <section style={base}>
          {str(c.title) && <H size={hs(s, 22)} style={{ marginBottom: 14 }}>{str(c.title)}</H>}
          <div style={{ display: "grid", gridTemplateColumns: narrow ? "1fr 1fr" : "2fr 1fr 1fr", gridAutoRows: narrow ? 110 : 140, gap: 8 }}>
            {imgs.map((m, i) => <Jewel key={i} {...m} size={i === 0 && !narrow ? 150 : 70} style={{ borderRadius: s.style.corners === "square" ? 0 : 4, gridRow: i === 0 && !narrow ? "span 2" : undefined }} />)}
          </div>
        </section>
      );
    }
    case "faq":
      return (
        <section style={{ ...base, padding: `${pad(s)}px ${narrow ? 18 : 60}px` }}>
          {str(c.title) && <H size={hs(s, 22)} style={{ marginBottom: 10 }}>{str(c.title)}</H>}
          {list<ListItem>(c.items).map((it, i) => <div key={i} className="row sb" style={{ borderBottom: "1px solid #F0E9DF", padding: "12px 0", fontSize: 12.5, textAlign: "left" }}><b style={{ fontWeight: 600 }}>{it.title}</b><Icon name="plus" size={15} /></div>)}
        </section>
      );
    case "newsletter":
      return (
        <section style={{ ...base, textAlign: "center", padding: `${pad(s) + 6}px 30px` }}>
          <H size={hs(s, 24)} style={{ color: dark ? "#F2E8D0" : undefined }}>{str(c.title)}</H>
          <div style={{ fontSize: 12, opacity: 0.75, marginTop: 6 }}>{str(c.text)}</div>
          <div className="row g6" style={{ justifyContent: "center", marginTop: 14 }}><div style={{ width: 220, height: 34, background: dark ? "#3A312B" : "#fff", border: dark ? "none" : "1px solid #E5DCCF", borderRadius: "var(--sbtn)" }} /><span style={{ background: "var(--acc)", color: "#231C17", fontSize: 11.5, fontWeight: 700, padding: "10px 16px", borderRadius: "var(--sbtn)" }}>{str(c.buttonLabel)}</span></div>
        </section>
      );
    case "contact":
      return (
        <section style={{ ...base, display: "flex", flexDirection: narrow ? "column" : "row", gap: 24, alignItems: "flex-start" }}>
          <div className="f1 col g10" style={{ width: "100%" }}><H size={20}>{str(c.title)}</H><div className="row g8"><div className="s-in f1">Your name</div><div className="s-in f1">Phone</div></div><div className="s-in">Email</div><div className="s-in" style={{ height: 70, alignItems: "flex-start", paddingTop: 9 }}>How can we help?</div><div style={{ alignSelf: "flex-start" }}><SBtn b={{ label: str(c.buttonLabel), link: "", style: "solid" }} /></div></div>
          <div style={{ width: narrow ? "100%" : 300 }} className="col g12"><div><H size={16}>Our atelier</H><div className="s-p">{str(c.address)}</div></div><div><H size={16}>Opening hours</H><div className="s-p" style={{ whiteSpace: "pre-line" }}>{str(c.hours)}</div></div></div>
        </section>
      );
    case "pageHeading":
      return (
        <section style={{ ...base, borderBottom: "1px solid #F0E9DF" }}>
          {str(c.eyebrow) && <div className="s-crumb" style={{ letterSpacing: ".12em" }}>{str(c.eyebrow)}</div>}
          <H size={hs(s, 28)}>{str(c.title)}</H>
          {str(c.text) && <div className="s-p" style={{ marginTop: 4 }}>{str(c.text)}</div>}
        </section>
      );
    case "blogList":
      return (
        <section style={base}>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${narrow ? (device === "mobile" ? 1 : 2) : 3},1fr)`, gap: 16, textAlign: "left" }}>
            {posts.slice(0, narrow ? 2 : 3).map((p) => (
              <div key={p.id}><Jewel kind={p.kind} tone={p.tone} size={64} style={{ height: 120, borderRadius: 3 }} /><div style={{ fontSize: 9.5, letterSpacing: ".14em", color: "var(--acc)", fontWeight: 700, marginTop: 9 }}>{p.category.toUpperCase()}</div><H size={14} style={{ marginTop: 4, lineHeight: 1.3 }}>{p.title}</H>{c.showDate !== false && <div style={{ fontSize: 10, color: "#9C8B78", marginTop: 5 }}>{p.date} · {p.read} min read</div>}</div>
            ))}
          </div>
        </section>
      );
    case "shopGrid":
      return (
        <section style={base}>
          {c.showFilters !== false && <div className="row g6 wrap" style={{ marginBottom: 14 }}>{["All", "Engagement Rings", "Earrings", "Bridal Edit", "Necklaces"].map((t, i) => <span key={t} className={`s-chip${i === 0 ? " on" : ""}`}>{t}</span>)}</div>}
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${device === "desktop" ? 4 : 2},1fr)`, gap: 12 }}>
            {products.filter((p) => p.visible).slice(0, device === "desktop" ? 8 : 4).map((p) => (
              <div key={p.id} className="s-card" style={{ position: "relative" }}>
                <Jewel kind={p.kind} tone={p.tone} size={80} style={{ height: device === "desktop" ? 130 : 150, borderRadius: 3 }}>{c.saleBadge !== false && p.salePrice && <span style={{ position: "absolute", top: 8, left: 8, fontSize: 9, fontWeight: 700, background: "#fff", color: "#9B3A4A", padding: "2px 6px", borderRadius: 2 }}>SALE</span>}</Jewel>
                <b>{p.name}</b><span>{inr(p.salePrice ?? p.price)}</span>
              </div>
            ))}
          </div>
        </section>
      );
    case "productInfo": {
      const p = products[0];
      return (
        <section style={{ ...base, display: "flex", flexDirection: narrow ? "column" : "row", gap: 24 }}>
          <Jewel kind={p.kind} tone={p.tone} size={narrow ? 150 : 180} style={{ flex: 1.1, height: narrow ? 240 : 320, borderRadius: 3 }} />
          <div className="f1">
            <Eyebrow>RINGS · 18K YELLOW GOLD</Eyebrow><H size={26}>{p.name}</H>
            <div className="row g8" style={{ margin: "8px 0" }}><b style={{ fontSize: 17, color: "#8C6A2B" }}>{inr(p.salePrice!)}</b><span style={{ fontSize: 13, color: "#A99C8E", textDecoration: "line-through" }}>{inr(p.price)}</span>{c.saveBadge !== false && <span style={{ fontSize: 10, background: "#F6E9E6", color: "#9B3A4A", padding: "2px 7px", borderRadius: 3, fontWeight: 700 }}>SAVE 9%</span>}</div>
            <div className="s-p">{p.description}</div>
            <div style={{ fontSize: 11, margin: "12px 0 6px", color: "#6B5E52" }}>Ring size</div>
            <div className="row g6">{["10", "12", "14", "16", "18"].map((z) => <span key={z} style={{ display: "inline-grid", placeItems: "center", width: 34, height: 28, border: "1px solid #E5DCCF", fontSize: 10.5, borderRadius: 2, ...(z === "12" ? { background: "#231C17", color: "#fff", borderColor: "#231C17" } : {}) }}>{z}</span>)}</div>
            <div style={{ marginTop: 14, background: "var(--sink)", color: "#fff", textAlign: "center", padding: 11, fontSize: 12, fontWeight: 600, borderRadius: "var(--sbtn)" }}>{str(c.buttonLabel, "Add to Bag")}</div>
            {c.delivery !== false && <div className="row g6" style={{ marginTop: 8, fontSize: 10.5, color: "#16A34A" }}><Icon name="check" size={12} />In stock · ships in 2 days</div>}
          </div>
        </section>
      );
    }
    case "postHeader": {
      const p = posts[0];
      return (
        <section style={{ ...base, textAlign: "center" }}>
          <Eyebrow>{p.category.toUpperCase()}</Eyebrow>
          <H size={narrow ? 24 : 30} style={{ maxWidth: 560, margin: "0 auto" }}>{p.title}</H>
          <div className="row g10" style={{ justifyContent: "center", marginTop: 12, fontSize: 11, color: "#7A6C5E" }}><span>{p.author}</span>·<span>{p.date}</span>{c.readTime !== false && <><span>·</span><span>{p.read} min read</span></>}</div>
        </section>
      );
    }
    case "legal":
      return (
        <section style={{ ...base, padding: `${pad(s)}px ${narrow ? 18 : 60}px` }}>
          <div style={{ maxWidth: 640, margin: "0 auto" }} className="col g8">
            {str(c.body).split("\n\n").map((para, i) => {
              const [h, ...rest] = para.split("\n");
              return rest.length ? <div key={i}><H size={16}>{h}</H><div className="s-p" style={{ marginTop: 4 }}>{rest.join(" ")}</div></div> : <div key={i} className="s-p">{h}</div>;
            })}
          </div>
        </section>
      );
    case "footer":
      return (
        <footer className="s-foot" style={{ flexDirection: narrow ? "column" : "row", gap: 8 }}>
          <b>{ctx.doc.menus.main[0] ? "Ivy & Gold" : ""}</b>
          <span>{ctx.doc.menus.footer.map((m) => m.label).join(" · ")}</span>
          <span>{str(c.copyright)}</span>
        </footer>
      );
  }
}

function Menu({ items, style, onNavigate }: { items: MenuItem[]; style: SiteDoc["menus"]["style"]; onNavigate?: (t: string) => void }) {
  if (style === "burger") return <Icon name="menu" size={17} />;
  return (
    <div className="row g20 s-links" style={{ marginLeft: style === "left" ? 28 : 0, marginRight: style === "left" ? "auto" : 0 }}>
      {items.map((m) => (
        <span key={m.id} onClick={(e) => { if (onNavigate) { e.stopPropagation(); onNavigate(m.target); } }} style={m.highlight ? { background: "var(--sink)", color: "#fff", padding: "5px 10px", borderRadius: "var(--sbtn)" } : undefined}>
          {m.label}{m.children.length ? " ▾" : ""}
        </span>
      ))}
    </div>
  );
}
