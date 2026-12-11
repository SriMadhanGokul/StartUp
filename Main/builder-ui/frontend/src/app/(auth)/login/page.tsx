"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Checkbox, Field, TextInput } from "@/components/ui/primitives";
import { GoogleIcon } from "../GoogleIcon";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("priya@ivyandgold.com");
  const [pw, setPw] = useState("");
  const [keep, setKeep] = useState(true);
  const [step, setStep] = useState<"login" | "code">("login");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [err, setErr] = useState("");
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const box: React.CSSProperties = { width: 440, maxWidth: "100%", background: "#fff", border: "1px solid var(--line)", borderRadius: 22, boxShadow: "0 20px 60px rgba(40,20,90,.10)", padding: "32px 34px" };

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(900px 500px at 20% 0%,#EDE4FF 0%,transparent 60%),radial-gradient(800px 500px at 100% 100%,#F3EEFF 0%,transparent 60%),#FBFAFE" }}>
      <div className="row sb" style={{ padding: "24px 40px" }}><Link href="/" className="logo"><div className="mk"><Icon name="layers" /></div>Lumora</Link><span className="sm mut">New to Lumora? <Link href="/signup" className="b" style={{ color: "var(--p6)" }}>Create a free account</Link></span></div>
      <div className="row" style={{ justifyContent: "center", marginTop: 20 }}>
        {step === "login" ? (
          <form style={box} className="col g14" onSubmit={(e) => { e.preventDefault(); if (!email || !pw) return setErr("Please enter your email and password."); setErr(""); setStep("code"); }}>
            <div style={{ textAlign: "center" }}><h1 style={{ fontSize: 26 }}>Welcome back</h1><div className="mut" style={{ marginTop: 5 }}>Log in to manage your websites</div></div>
            <button type="button" className="btn" style={{ height: 44, justifyContent: "center" }}><GoogleIcon />Continue with Google</button>
            <button type="button" className="btn" style={{ height: 44, justifyContent: "center" }}><Icon name="phone" size={17} />Continue with phone number</button>
            <div className="row g12 xs mut2"><span className="divider f1" />or<span className="divider f1" /></div>
            <Field label="Email"><TextInput value={email} onChange={setEmail} style={{ height: 44, borderRadius: 12 }} /></Field>
            <Field label="Password" right={<button type="button" className="xs b" style={{ color: "var(--p6)", background: "none", border: "none" }}>Forgot password?</button>}>
              <label className="inp" style={{ height: 44, borderRadius: 12 }}><input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Your password" /></label>
            </Field>
            <label className="row g8 sm"><Checkbox on={keep} onChange={setKeep} />Keep me logged in on this device</label>
            {err && <div className="row g6 sm" style={{ color: "var(--err)" }}><Icon name="alert" size={14} />{err}</div>}
            <button type="submit" className="btn pr" style={{ height: 46, justifyContent: "center", fontSize: 14, borderRadius: 12 }}>Log in</button>
            <div className="xs mut" style={{ textAlign: "center" }}>Prefer no password? <b style={{ color: "var(--p6)" }}>Email me a login link</b></div>
          </form>
        ) : (
          <form style={{ ...box, width: 400 }} className="col g14" onSubmit={(e) => { e.preventDefault(); if (code.join("").length === 6) router.push("/dashboard"); }}>
            <span className="ic2" style={{ width: 48, height: 48, borderRadius: 14, margin: "0 auto" }}><Icon name="shield" size={22} /></span>
            <div style={{ textAlign: "center" }}><h2 style={{ fontSize: 19 }}>Enter your 6-digit code</h2><div className="sm mut" style={{ marginTop: 5, lineHeight: 1.5 }}>We sent a code to your phone ending in <b style={{ color: "var(--ink)" }}>••22</b> to keep your account safe.</div></div>
            <div className="row g8" style={{ justifyContent: "center" }}>
              {code.map((c, i) => (
                <input key={i} ref={(el) => { refs.current[i] = el; }} value={c} inputMode="numeric" maxLength={1} aria-label={`Digit ${i + 1}`}
                  onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); const n = [...code]; n[i] = v; setCode(n); if (v && i < 5) refs.current[i + 1]?.focus(); }}
                  onKeyDown={(e) => { if (e.key === "Backspace" && !code[i] && i > 0) refs.current[i - 1]?.focus(); }}
                  style={{ width: 48, height: 56, border: "1.5px solid var(--line2)", borderRadius: 12, textAlign: "center", fontSize: 22, fontWeight: 700 }} />
              ))}
            </div>
            <button type="submit" className="btn pr" disabled={code.join("").length < 6} style={{ height: 44, justifyContent: "center", borderRadius: 12 }}>Verify &amp; log in</button>
            <div className="xs mut" style={{ textAlign: "center" }}>Didn’t get it? <b style={{ color: "var(--p6)" }}>Resend</b> · <button type="button" className="b" style={{ color: "var(--p6)", background: "none", border: "none" }} onClick={() => setStep("login")}>Use another way</button></div>
            <div className="row g8 xs" style={{ padding: "10px 12px", borderRadius: 10, background: "#F0FDF4", color: "#166534", justifyContent: "center" }}><Icon name="lock" size={13} />Two-step sign-in is turned on for this account</div>
          </form>
        )}
      </div>
    </div>
  );
}
