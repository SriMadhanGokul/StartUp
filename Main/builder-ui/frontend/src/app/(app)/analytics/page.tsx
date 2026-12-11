"use client";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Icon } from "@/components/ui/Icon";
import { Btn, PageHead, Seg, Stat, toast } from "@/components/ui/primitives";
import { HBar, LineChart } from "@/components/charts";

const DATA = {
  "7": [320, 340, 360, 330, 380, 410, 456],
  "30": [180, 220, 200, 262, 240, 300, 280, 310, 290, 350, 330, 375, 355, 395, 370, 425, 410, 456, 440],
  "90": [120, 140, 150, 170, 160, 190, 210, 230, 220, 260, 280, 300, 320, 350, 370, 400, 430, 456],
};

export default function AnalyticsPage() {
  const [range, setRange] = useState<"7" | "30" | "90">("30");
  return (
    <>
      <TopBar title="Analytics" />
      <div className="content col g16">
        <PageHead title="How your website is doing" sub="Ivy & Gold Jewellery" actions={<><Seg value={range} onChange={setRange} options={[{ value: "7", label: "7 days" }, { value: "30", label: "30 days" }, { value: "90", label: "90 days" }]} /><Btn icon="download" onClick={() => toast("Report downloading…")}>Download report</Btn></>} />
        <div className="row g16 wrap">
          <Stat label="Visitors" value="12,480" note="↑ 18.2%" trend="up" /><Stat label="Page views" value="48,906" note="↑ 14.0%" trend="up" />
          <Stat label="Avg. time on site" value="3m 12s" note="↑ 0m 22s" trend="up" /><Stat label="Orders" value="326" note="↑ 9.4%" trend="up" /><Stat label="Visitors who bought" value="2.6%" note="↓ 0.2%" trend="down" />
        </div>
        <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
          <div className="card sect f1" style={{ flex: 1.7, minWidth: 420 }}>
            <div className="row sb"><h2>Visitors</h2><span className="xs mut">Last {range} days</span></div>
            <LineChart data={DATA[range]} labels={["Start", "", "", "", "Today"]} height={214} />
          </div>
          <div className="card sect" style={{ width: 330 }}>
            <h2 style={{ marginBottom: 10 }}>Where visitors come from</h2>
            <HBar label="Google search" value="42%" pct={42} width={110} /><HBar label="Instagram" value="28%" pct={28} color="#A78BFA" width={110} /><HBar label="Direct" value="18%" pct={18} color="#F59E0B" width={110} /><HBar label="WhatsApp" value="12%" pct={12} color="#16A34A" width={110} />
            <div className="row g6 xs" style={{ marginTop: 14, padding: "9px 10px", borderRadius: 10, background: "var(--p05)", color: "var(--p7)" }}><Icon name="sparkles" size={13} />Instagram visitors grew 41%. Try adding a shop link to your bio.</div>
          </div>
        </div>
        <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
          <div className="card sect f1"><h2 style={{ marginBottom: 6 }}>Top pages</h2><HBar label="Home" value="5,820" pct={92} width={150} /><HBar label="Shop / Collections" value="3,940" pct={64} width={150} /><HBar label="Aria Solitaire Ring" value="1,610" pct={38} width={150} /></div>
          <div className="card sect f1"><h2 style={{ marginBottom: 6 }}>Devices</h2><HBar label={<span className="row g6"><Icon name="phone" size={14} />Mobile</span>} value="71%" pct={71} width={110} /><HBar label={<span className="row g6"><Icon name="monitor" size={14} />Desktop</span>} value="24%" pct={24} width={110} /><HBar label={<span className="row g6"><Icon name="tablet" size={14} />Tablet</span>} value="5%" pct={5} width={110} /></div>
          <div className="card sect f1"><h2 style={{ marginBottom: 6 }}>Top cities</h2><HBar label="Jaipur" value="31%" pct={48} width={110} /><HBar label="Mumbai" value="19%" pct={30} width={110} /><HBar label="Delhi" value="15%" pct={24} width={110} /></div>
        </div>
      </div>
    </>
  );
}
