import Link from "next/link";
import { TopBar } from "@/components/shell/Shells";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Pill, Stat } from "@/components/ui/primitives";
import { HBar, LineChart } from "@/components/charts";
import { business } from "@/lib/mock";

const visits = [180, 220, 200, 262, 240, 300, 280, 310, 290, 350, 330, 375, 355, 395, 370, 425, 410, 456, 440];
const lastMonth = [140, 160, 172, 190, 205, 230, 238, 255, 272, 285];

export default function DashboardPage() {
  return (
    <>
      <TopBar title={`Good morning, ${business.owner.name.split(" ")[0]} 👋`} sub={`Here’s how ${business.name.split(" Jewellery")[0]} is doing today`} />
      <div className="content col g16">
        <div className="card row g20" style={{ padding: 16, alignItems: "stretch", flexWrap: "wrap" }}>
          <Jewel kind="neck" tone="a" size={90} style={{ width: 230, height: 132, borderRadius: 12, border: "1px solid var(--line)" }} />
          <div className="f1 col" style={{ justifyContent: "space-between", minWidth: 300 }}>
            <div>
              <div className="row g8"><h2 style={{ fontSize: 17 }}>{business.name}</h2><Pill tone="ok" dot>Live</Pill></div>
              <a href={`https://${business.domain}`} className="row g6 sm" style={{ marginTop: 6, color: "var(--p6)", fontWeight: 600 }}><Icon name="globe" size={14} />{business.domain}<Icon name="ext" size={12} /></a>
              <div className="row g16 xs mut wrap" style={{ marginTop: 8 }}><span className="row g4"><Icon name="clock" size={12} />Last published 2 hours ago</span><span className="row g4"><Icon name="lock" size={12} />SSL secure</span><span className="row g4"><Icon name="files" size={12} />10 pages · 48 products</span></div>
            </div>
            <div className="row g8" style={{ marginTop: 12 }}><Link href="/editor" className="btn pr"><Icon name="pen" size={14} />Edit Website</Link><Link href="/preview" className="btn"><Icon name="eye" size={14} />View Live Site</Link><Link href="/publishing" className="btn"><Icon name="rocket" size={14} />Republish</Link></div>
          </div>
          <div className="col" style={{ width: 300, borderLeft: "1px solid var(--line)", paddingLeft: 20 }}>
            <div className="row sb"><span className="b">Website setup</span><span className="b" style={{ color: "var(--p6)" }}>80%</span></div>
            <div className="pbar" style={{ margin: "8px 0 6px" }}><div style={{ width: "80%" }} /></div>
            <Check done>Add your logo &amp; business details</Check>
            <Check done>Add at least 5 products</Check>
            <Check><b>Write your FAQ page</b><Link href="/editor#ai" className="pill p" style={{ marginLeft: "auto", height: 20 }}><Icon name="sparkles" size={10} />AI can help</Link></Check>
          </div>
        </div>
        <div className="row g16 wrap">
          <Stat label="Visitors (30 days)" value="12,480" note="↑ 18.2% vs last month" trend="up" icon="users" />
          <Stat label="Orders" value="326" note="↑ 9.4% vs last month" trend="up" icon="bag" />
          <Stat label="Revenue" value="₹18.6L" note="↑ 12.1% vs last month" trend="up" icon="dollar" />
          <div className="card kpi f1"><div className="row sb sm mut">New enquiries<Icon name="inbox" size={15} /></div><div className="v">24</div><Link href="/enquiries" className="xs" style={{ color: "var(--warn)", fontWeight: 600 }}>4 waiting for reply</Link></div>
        </div>
        <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
          <div className="card" style={{ padding: "16px 18px", flex: 1.5, minWidth: 420 }}>
            <div className="row sb"><div><h2>Website visitors</h2><div className="xs mut">Last 30 days</div></div><div className="seg"><span>7D</span><span className="on">30D</span><span>90D</span></div></div>
            <LineChart data={visits} compare={lastMonth} labels={["Oct 14", "Oct 21", "Oct 28", "Nov 4", "Nov 11"]} />
            <div className="divider" style={{ margin: "6px 0 10px" }} />
            <div className="row sb" style={{ marginBottom: 6 }}><span className="b sm">Most visited pages</span><span className="xs mut">Views</span></div>
            <HBar label="Home" value="5,820" pct={92} /><HBar label="Shop / Collections" value="3,940" pct={64} color="#9F7AEA" /><HBar label="Aria Solitaire Ring" value="1,610" pct={38} color="#C4B5FD" />
          </div>
          <div className="col g10" style={{ width: 270 }}>
            <h2>Quick actions</h2>
            {([["bag", "Add a product", "Photos, price & stock", "/products", ""], ["pen", "Write a blog post", "Share news & stories", "/blog", "b"], ["link", "Connect a domain", "Use your own web address", "/domains", "g"], ["sparkles", "Review my website", "AI checks for missing info", "/editor#ai", "o"]] as [IconName, string, string, string, string][]).map(([ic, t, d, h, tone]) => (
              <Link key={t} href={h} className="row g10 card" style={{ padding: "11px 12px", borderRadius: 12 }}><span className={`ic2 ${tone}`}><Icon name={ic} size={16} /></span><div className="f1"><div className="b">{t}</div><div className="xs mut">{d}</div></div><Icon name="chevr" size={14} color="#9A97AE" /></Link>
            ))}
          </div>
          <div className="card" style={{ width: 300, padding: "14px 16px" }}>
            <div className="row sb" style={{ marginBottom: 4 }}><h2>Recent activity</h2><span className="xs b" style={{ color: "var(--p6)" }}>View all</span></div>
            {([["bag", "g", "New order #1042 · ₹48,900", "Aria Solitaire Ring · 8 min ago"], ["mail", "o", "Enquiry from Ananya R.", "“Do you do custom bridal sets?” · 1 h"], ["rocket", "", "Website published", "3 pages updated · 2 h ago"], ["image", "b", "12 photos uploaded", "Heritage Edit folder · Yesterday"]] as [IconName, string, string, string][]).map(([ic, tone, t, d]) => (
              <div key={t} className="lrow" style={{ alignItems: "flex-start", padding: "9px 0" }}><span className={`ic2 sm ${tone}`}><Icon name={ic} size={14} /></span><div className="f1"><div className="sm b">{t}</div><div className="xs mut">{d}</div></div></div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function Check({ done, children }: { done?: boolean; children: React.ReactNode }) {
  return (
    <div className="row g8" style={{ padding: "6px 0", fontSize: 12.5 }}>
      {done ? <span style={{ width: 18, height: 18, borderRadius: "50%", background: "var(--ok)", display: "grid", placeItems: "center", color: "#fff" }}><Icon name="check" size={11} /></span>
        : <span style={{ width: 18, height: 18, borderRadius: "50%", border: "1.5px dashed #C9C5D6" }} />}
      <span className={done ? "mut" : "row f1"} style={done ? { textDecoration: "line-through" } : undefined}>{children}</span>
    </div>
  );
}
