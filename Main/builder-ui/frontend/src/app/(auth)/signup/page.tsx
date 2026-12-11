"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Jewel } from "@/components/ui/Jewel";
import { Field, Pill, TextInput } from "@/components/ui/primitives";
import { GoogleIcon } from "../GoogleIcon";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const strength = [pw.length >= 8, /[A-Z]/.test(pw) || /[0-9]/.test(pw), /[^A-Za-z0-9]/.test(pw), pw.length >= 12].filter(Boolean).length;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setErr("Please tell us your name.");
    if (!/\S+@\S+\.\S+/.test(email)) return setErr("Please enter a valid email address.");
    if (pw.length < 8) return setErr("Your password needs at least 8 characters.");
    // TODO(api): POST /auth/signup
    router.push("/onboarding");
  };
  return (
    <div className="row" style={{ minHeight: "100vh", background: "#fff", alignItems: "stretch" }}>
      <div className="f1 col" style={{ padding: "28px 56px" }}>
        <div className="row sb"><Link href="/" className="logo"><div className="mk"><Icon name="layers" /></div>Lumora</Link><span className="sm mut">Already have an account? <Link href="/login" className="b" style={{ color: "var(--p6)" }}>Log in</Link></span></div>
        <form onSubmit={submit} className="col g16" style={{ width: 400, maxWidth: "100%", margin: "auto" }}>
          <div><h1 style={{ fontSize: 30 }}>Create your free account</h1><div className="mut md" style={{ marginTop: 6 }}>Build a beautiful website in minutes. No coding, no credit card.</div></div>
          <div className="row g10"><button type="button" className="btn f1" style={{ height: 44, justifyContent: "center" }}><GoogleIcon />Google</button><button type="button" className="btn f1" style={{ height: 44, justifyContent: "center" }}><Icon name="phone" size={17} />Phone number</button></div>
          <div className="row g12 xs mut2"><span className="divider f1" />or sign up with email<span className="divider f1" /></div>
          <Field label="Your name"><TextInput value={name} onChange={setName} placeholder="Priya Soni" style={{ height: 44, borderRadius: 12 }} /></Field>
          <Field label="Email"><TextInput value={email} onChange={setEmail} placeholder="you@business.com" style={{ height: 44, borderRadius: 12 }} /></Field>
          <Field label="Create a password">
            <label className="inp" style={{ height: 44, borderRadius: 12 }}><input type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="At least 8 characters" /><button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow((s) => !s)} style={{ background: "none", border: "none" }}><Icon name={show ? "eyeoff" : "eye"} size={16} color="#9A97AE" /></button></label>
            {pw && <><div className="row g6" style={{ marginTop: 8 }}>{[0, 1, 2, 3].map((i) => <span key={i} className="f1" style={{ height: 4, borderRadius: 9, background: i < strength ? (strength >= 3 ? "var(--ok)" : "var(--warn)") : "var(--line2)" }} />)}</div><div className="hint" style={{ color: strength >= 3 ? "var(--ok)" : "var(--warn)", fontWeight: 600 }}>{strength >= 3 ? "Strong password" : "Add a number or symbol to make it stronger"}</div></>}
          </Field>
          {err && <div className="row g6 sm" style={{ color: "var(--err)" }}><Icon name="alert" size={14} />{err}</div>}
          <button type="submit" className="btn pr" style={{ height: 46, justifyContent: "center", fontSize: 14, borderRadius: 12 }}>Create my account <Icon name="chevr" size={15} /></button>
          <div className="xs mut" style={{ textAlign: "center" }}>By signing up you agree to our <u>Terms</u> and <u>Privacy Policy</u>.</div>
        </form>
        <div className="row g16 xs mut"><span>© 2026 Lumora</span><span>Help</span></div>
      </div>
      <div style={{ width: 660, margin: 14, borderRadius: 24, background: "linear-gradient(160deg,#6D28D9 0%,#7C3AED 45%,#A78BFA 100%)", position: "relative", overflow: "hidden", color: "#fff", padding: 44 }} className="hide-sm">
        <Pill style={{ background: "rgba(255,255,255,.18)", color: "#fff" }} icon="sparkles">AI-powered website builder</Pill>
        <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1.15, marginTop: 16 }}>Your business online,<br />in about 5 minutes.</div>
        <div style={{ opacity: .85, marginTop: 10, fontSize: 14, maxWidth: 440, lineHeight: 1.55 }}>Answer a few questions, pick a design you love and let AI write your pages. You just review and publish.</div>
        <div className="row g16" style={{ marginTop: 20, fontSize: 12.5, fontWeight: 600 }}>{["Free forever plan", "128 templates", "Free SSL"].map((t) => <span key={t} className="row g6"><Icon name="check" size={14} />{t}</span>)}</div>
        <div style={{ position: "absolute", left: 44, right: -60, bottom: -30, height: 340, background: "#fff", borderRadius: 16, boxShadow: "0 30px 60px rgba(20,10,60,.35)", overflow: "hidden", color: "#231C17" }}>
          <div className="row sb" style={{ padding: "10px 16px", borderBottom: "1px solid #F0E9DF", background: "#FFFCF8" }}><b className="serif">Ivy &amp; Gold</b><span className="row g12" style={{ fontSize: 10, color: "#6B5E52" }}><span>Home</span><span>Shop</span><span>About</span></span></div>
          <div className="row" style={{ background: "#FBF6EF", height: 300 }}><div style={{ padding: "30px 24px" }} className="f1"><div className="eyebrow">NEW · THE HERITAGE EDIT</div><div className="serif" style={{ fontSize: 26, lineHeight: 1.15 }}>Timeless pieces,<br />crafted to be treasured</div></div><Jewel kind="neck" tone="a" size={170} style={{ width: 260, margin: "20px 30px 0 0", borderRadius: "130px 130px 0 0" }} /></div>
        </div>
      </div>
    </div>
  );
}
