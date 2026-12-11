"use client";
import Link from "next/link";
import { useState } from "react";
import { TopBar } from "@/components/shell/Shells";
import { Icon } from "@/components/ui/Icon";
import { Btn, DataTable, Pill, toast } from "@/components/ui/primitives";
import { business } from "@/lib/mock";

export default function PublishingPage() {
  const [found, setFound] = useState(1);
  const [checking, setChecking] = useState(false);
  const check = () => { setChecking(true); setTimeout(() => { setChecking(false); setFound(2); toast("Both settings found. Verifying your domain…"); }, 1200); };
  const steps = [["Domain added", "www.ivyandgold.in", true], ["Update DNS settings", `${found} of 2 settings found`, found === 2], ["Domain verified", "We check automatically", false], ["Secure certificate (SSL)", "Free, added for you", false]] as const;
  return (
    <>
      <TopBar title="Publishing & Domains" />
      <div className="content col g16">
        <div className="card row g20 wrap" style={{ padding: "18px 20px" }}>
          <span className="ic2 g" style={{ width: 52, height: 52, borderRadius: 14 }}><Icon name="globe" size={24} /></span>
          <div className="f1">
            <div className="row g8"><h2 style={{ fontSize: 17 }}>Your website is live</h2><Pill tone="ok" dot>Published</Pill><Pill tone="warn">2 unpublished changes</Pill></div>
            <div className="row g16 sm mut wrap" style={{ marginTop: 6 }}><span className="row g6" style={{ color: "var(--p6)", fontWeight: 600 }}><Icon name="link" size={14} />https://{business.domain}</span><span className="row g6"><Icon name="clock" size={13} />Last published today at 9:42 AM</span><span className="row g6"><Icon name="lock" size={13} color="#16A34A" />Secure (SSL active)</span></div>
          </div>
          <Link href="/preview" className="btn"><Icon name="ext" size={14} />View Live Site</Link>
          <Link href="/editor" className="btn pr"><Icon name="refresh" size={14} />Republish Website</Link>
        </div>
        <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
          <div className="col g16 f1" style={{ minWidth: 520 }}>
            <div className="card" style={{ padding: "16px 18px" }}>
              <div className="row sb" style={{ marginBottom: 12 }}><div><h2>Website addresses</h2><div className="xs mut">Where visitors can find your website</div></div><Link href="/domains" className="btn sm"><Icon name="plus" size={13} />Connect a domain</Link></div>
              {[["globe", "ivyandgold.com", "Your custom domain · Connected 14 Sep 2026", <><Pill tone="ok" icon="check">Connected</Pill><Pill tone="ok" icon="lock">SSL active</Pill></>, true],
                ["link", "www.ivyandgold.in", "Redirects to your main address", <><Pill tone="warn" icon="clock">Verifying…</Pill><Pill>SSL pending</Pill></>, false],
                ["layers", business.subdomain, "Free Lumora address · always available", <Pill key="a" tone="ok" icon="check">Active</Pill>, false]].map(([ic, d, sub, pills, main]) => (
                <div key={d as string} className="row g12" style={{ padding: "11px 12px", border: `1px solid ${main ? "var(--p3)" : "var(--line)"}`, background: main ? "var(--p05)" : undefined, borderRadius: 12, marginBottom: 8 }}>
                  <Icon name={ic as "globe"} size={17} color={main ? "#7C3AED" : "#6E6A85"} />
                  <div className="f1"><div className="b row g6">{d as string}{main && <Pill small tone="p">Main address</Pill>}</div><div className="xs mut">{sub as string}</div></div>
                  <div className="row g6">{pills as React.ReactNode}</div>
                </div>
              ))}
            </div>
            <div className="card col" style={{ padding: "16px 18px" }}>
              <div className="row sb"><div><h2>Finish connecting www.ivyandgold.in</h2><div className="xs mut">Copy these two settings into your domain provider (e.g. GoDaddy). It can take up to 24 hours.</div></div><Btn size="sm" icon="help">Step-by-step guide</Btn></div>
              <div style={{ marginTop: 12 }}>
                <DataTable head={["Type", "Name", "Value", "Status"]} rows={[
                  [<b key="t">A</b>, "@", <span key="v" className="code row g8">76.223.105.230 <CopyBtn v="76.223.105.230" /></span>, <Pill key="s" tone="ok" icon="check">Found</Pill>],
                  [<b key="t">CNAME</b>, "www", <span key="v" className="code row g8">sites.lumora.app <CopyBtn v="sites.lumora.app" /></span>, found === 2 ? <Pill key="s" tone="ok" icon="check">Found</Pill> : <Pill key="s" tone="warn" icon="clock">Waiting</Pill>],
                ]} />
              </div>
              <div className="row g8" style={{ marginTop: 12 }}><Btn size="sm" variant="pr" icon="refresh" disabled={checking} onClick={check}>{checking ? "Checking…" : "Check again"}</Btn><span className="xs mut">Last checked 2 minutes ago</span></div>
              <div className="row g10" style={{ marginTop: 16, padding: "11px 12px", borderRadius: 12, background: "var(--p05)", border: "1px solid var(--p2)" }}><Icon name="msg" size={16} color="#7C3AED" /><div className="f1"><div className="sm b">Stuck? We can do it for you.</div><div className="xs mut">Share access with our support team and we’ll connect your domain within a day.</div></div><Btn size="sm">Get help</Btn></div>
            </div>
          </div>
          <div className="col g16" style={{ width: 340 }}>
            <div className="card" style={{ padding: "16px 18px" }}>
              <h2 style={{ marginBottom: 12 }}>Connection progress</h2>
              {steps.map(([t, d, done], i) => {
                const current = !done && (i === 0 || steps[i - 1][2]);
                return (
                  <div key={t} className="row g12" style={{ alignItems: "flex-start", paddingBottom: 16, position: "relative" }}>
                    {i < 3 && <span style={{ position: "absolute", left: 12.5, top: 26, bottom: 0, width: 1.5, background: "var(--line2)" }} />}
                    <span style={{ width: 26, height: 26, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 11.5, fontWeight: 700, flex: "none", zIndex: 1, background: done ? "var(--ok)" : current ? "var(--p)" : "#F0EEF5", color: done || current ? "#fff" : "var(--mut)", boxShadow: current ? "0 0 0 4px var(--p1)" : undefined }}>{done ? <Icon name="check" size={13} /> : i + 1}</span>
                    <div><div className="b sm">{t}</div><div className="xs mut">{d}</div></div>
                  </div>
                );
              })}
            </div>
            <div className="card f1" style={{ padding: "14px 18px" }}>
              <div className="row sb"><h2>Publish history</h2><span className="xs b" style={{ color: "var(--p6)" }}>See all</span></div>
              {[["Live", "Today, 9:42 AM", "Updated Home, Shop"], ["v23", "10 Nov, 6:15 PM", "Added 6 products"], ["v22", "7 Nov, 11:03 AM", "New blog post"]].map(([v, t, d], i) => (
                <div key={v} className="lrow"><Pill tone={i ? "gr" : "ok"} style={{ width: 62, justifyContent: "center" }}>{v}</Pill><div className="f1"><div className="b sm">{t}</div><div className="xs mut">{d}</div></div>{i > 0 && <button className="xs b" style={{ color: "var(--p6)", background: "none", border: "none" }} onClick={() => toast(`Restoring ${v}…`)}>Restore</button>}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function CopyBtn({ v }: { v: string }) {
  return <button className="row g4 xs b" style={{ color: "var(--p6)", background: "none", border: "none", fontFamily: "var(--font-jakarta)" }} onClick={() => { navigator.clipboard?.writeText(v); toast("Copied"); }}><Icon name="copy" size={12} />Copy</button>;
}
