"use client";
import { useId } from "react";
import clsx from "clsx";

/** Placeholder product photography used across the sample site (CSS gradient + SVG jewellery). */
export type JewelKind = "ring" | "neck" | "ear" | "bang";
export type JewelTone = "a" | "b" | "c" | "d" | "e" | "f";

export function Jewel({ kind, tone = "a", size, className, style, children }: {
  kind?: JewelKind; tone?: JewelTone; size?: number; className?: string; style?: React.CSSProperties; children?: React.ReactNode;
}) {
  const id = useId().replace(/:/g, "");
  const w = size ?? 80;
  const gold = (
    <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FFF3D1" /><stop offset=".45" stopColor="#E2B866" /><stop offset="1" stopColor="#9A6B22" />
    </linearGradient>
  );
  let art: React.ReactNode = null;
  if (kind === "ring")
    art = (<>
      <defs>{gold}<radialGradient id={`d${id}`} cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#DCE7F2" /><stop offset="1" stopColor="#A9BED3" /></radialGradient></defs>
      <ellipse cx="50" cy="86" rx="26" ry="4" fill="rgba(60,40,10,.18)" />
      <ellipse cx="50" cy="60" rx="24" ry="22" fill="none" stroke={`url(#g${id})`} strokeWidth="6" />
      <path d="M40 34 L50 22 L60 34 L50 44 Z" fill={`url(#d${id})`} stroke="#fff" strokeWidth=".8" />
    </>);
  if (kind === "neck")
    art = (<>
      <defs>{gold}</defs>
      <path d="M18 12 C 22 60, 78 60, 82 12" fill="none" stroke={`url(#g${id})`} strokeWidth="1.6" />
      <path d="M50 52 l-7 9 7 14 7-14z" fill="#7B1E3A" stroke="#E7C27A" strokeWidth="1.6" />
      <circle cx="50" cy="50" r="2.5" fill={`url(#g${id})`} />
    </>);
  if (kind === "ear")
    art = (<>
      <defs>{gold}<radialGradient id={`p${id}`} cx=".35" cy=".35" r=".7"><stop offset="0" stopColor="#fff" /><stop offset=".7" stopColor="#EFE7DD" /><stop offset="1" stopColor="#C9BBA8" /></radialGradient></defs>
      {[-14, 14].map((dx) => (
        <g key={dx} transform={`translate(${dx} 0)`}>
          <circle cx="50" cy="30" r="5" fill={`url(#g${id})`} /><path d="M50 35v10" stroke={`url(#g${id})`} strokeWidth="1.6" />
          <circle cx="50" cy="58" r="11" fill={`url(#p${id})`} />
        </g>
      ))}
    </>);
  if (kind === "bang")
    art = (<>
      <defs>{gold}</defs>
      <ellipse cx="50" cy="80" rx="30" ry="4" fill="rgba(60,40,10,.15)" />
      <ellipse cx="44" cy="52" rx="26" ry="22" fill="none" stroke={`url(#g${id})`} strokeWidth="5" />
      <ellipse cx="58" cy="54" rx="26" ry="22" fill="none" stroke={`url(#g${id})`} strokeWidth="3" />
    </>);
  return (
    <div className={clsx("jw", tone, className)} style={style}>
      {art && <svg className="gem" width={w} height={w} viewBox="0 0 100 100">{art}</svg>}
      {children}
    </div>
  );
}
