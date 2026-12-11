"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { create } from "zustand";
import { Icon, type IconName } from "./Icon";

/* ---------- Buttons ---------- */
type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "pr" | "soft" | "ghost" | "ai" | "danger" | "default"; size?: "sm" | "md"; icon?: IconName; iconRight?: IconName; iconOnly?: boolean; tip?: string;
};
export function Btn({ variant = "default", size = "md", icon, iconRight, iconOnly, tip, className, children, ...rest }: BtnProps) {
  return (
    <button
      type="button"
      data-tip={tip}
      aria-label={tip}
      className={clsx("btn", variant === "ai" ? "aibtn" : variant !== "default" && variant, size === "sm" && "sm", iconOnly && "icon", className)}
      {...rest}
    >
      {icon && <Icon name={icon} size={size === "sm" ? 13 : 15} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === "sm" ? 13 : 15} />}
    </button>
  );
}

/* ---------- Form ---------- */
export function Toggle({ on, onChange, label }: { on: boolean; onChange?: (v: boolean) => void; label?: string }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className={clsx("tog", on && "on")} onClick={() => onChange?.(!on)} />;
}
export function Checkbox({ on, onChange }: { on: boolean; onChange?: (v: boolean) => void }) {
  return <span role="checkbox" aria-checked={on} className={clsx("chk", on && "on")} onClick={(e) => { e.stopPropagation(); onChange?.(!on); }} />;
}
export function Seg<T extends string>({ options, value, onChange, full, className }: {
  options: { value: T; label: React.ReactNode; icon?: IconName }[]; value: T; onChange: (v: T) => void; full?: boolean; className?: string;
}) {
  return (
    <div className={clsx("seg", className)} style={full ? { width: "100%" } : undefined}>
      {options.map((o) => (
        <span key={o.value} className={clsx(o.value === value && "on", full && "f1")} style={full ? { justifyContent: "center" } : undefined} onClick={() => onChange(o.value)}>
          {o.icon && <Icon name={o.icon} size={15} />}{o.label}
        </span>
      ))}
    </div>
  );
}
export function Field({ label, hint, children, right }: { label?: React.ReactNode; hint?: React.ReactNode; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="fld">
      {label && <div className="lbl" style={right ? { justifyContent: "space-between" } : undefined}>{label}{right}</div>}
      {children}
      {hint && <div className="hint">{hint}</div>}
    </div>
  );
}
export function TextInput({ value, onChange, placeholder, prefix, icon, className, style }: {
  value: string; onChange?: (v: string) => void; placeholder?: string; prefix?: string; icon?: IconName; className?: string; style?: React.CSSProperties;
}) {
  return (
    <label className={clsx("inp", className)} style={style}>
      {icon && <Icon name={icon} size={15} color="#9A97AE" />}
      {prefix && <span className="mut2" style={{ whiteSpace: "nowrap" }}>{prefix}</span>}
      <input value={value} placeholder={placeholder} onChange={(e) => onChange?.(e.target.value)} readOnly={!onChange} />
    </label>
  );
}
export function TextArea({ value, onChange, rows = 3, placeholder }: { value: string; onChange?: (v: string) => void; rows?: number; placeholder?: string }) {
  return <label className="ta" style={{ display: "block" }}><textarea rows={rows} value={value} placeholder={placeholder} onChange={(e) => onChange?.(e.target.value)} readOnly={!onChange} /></label>;
}
export function ToggleRow({ title, desc, on, onChange }: { title: string; desc?: string; on: boolean; onChange?: (v: boolean) => void }) {
  return (
    <div className="row g10" style={{ padding: "10px 12px", border: "1px solid var(--line)", borderRadius: 12 }}>
      <div className="f1"><div className="sm b">{title}</div>{desc && <div className="xs mut">{desc}</div>}</div>
      <Toggle on={on} onChange={onChange} label={title} />
    </div>
  );
}

/* ---------- Display ---------- */
export type Tone = "ok" | "warn" | "err" | "p" | "gr" | "blue";
export function Pill({ tone = "gr", dot, icon, children, small, style }: { tone?: Tone; dot?: boolean; icon?: IconName; small?: boolean; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <span className={clsx("pill", tone)} style={{ ...(small ? { height: 18, fontSize: 10 } : {}), ...style }}>
      {dot && <span className="dot" />}{icon && <Icon name={icon} size={11} />}{children}
    </span>
  );
}
export function Stat({ label, value, note, trend, icon }: { label: string; value: string; note?: string; trend?: "up" | "down"; icon?: IconName }) {
  return (
    <div className="card kpi f1">
      <div className="row sb sm mut">{label}{icon && <Icon name={icon} size={15} />}</div>
      <div className="v">{value}</div>
      {note && <span className={trend === "up" ? "up" : trend === "down" ? "down" : "xs mut"}>{note}</span>}
    </div>
  );
}
export function PageHead({ title, sub, actions }: { title: string; sub?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="row sb" style={{ alignItems: "flex-end", gap: 16 }}>
      <div><h1>{title}</h1>{sub && <div className="mut" style={{ marginTop: 3 }}>{sub}</div>}</div>
      {actions && <div className="row g8">{actions}</div>}
    </div>
  );
}
export function Avatar({ text, color = "#7C3AED", size = 30 }: { text: string; color?: string; size?: number }) {
  return <div className="av" style={{ background: color, width: size, height: size, fontSize: size * 0.37 }}>{text}</div>;
}
export function Empty({ icon, title, desc, action }: { icon: IconName; title: string; desc: string; action?: React.ReactNode }) {
  return (
    <div className="col" style={{ alignItems: "center", textAlign: "center", padding: "48px 24px", gap: 10 }}>
      <div className="ic2" style={{ width: 64, height: 64, borderRadius: 20 }}><Icon name={icon} size={28} /></div>
      <h2 style={{ fontSize: 18 }}>{title}</h2>
      <div className="mut" style={{ maxWidth: 420, lineHeight: 1.55 }}>{desc}</div>
      {action}
    </div>
  );
}

/* ---------- Table ---------- */
export function DataTable({ head, rows, toolbar, footer }: { head: React.ReactNode[]; rows: React.ReactNode[][]; toolbar?: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <div className="card" style={{ overflow: "hidden" }}>
      {toolbar}
      <div style={{ overflowX: "auto" }}>
        <table className="tbl">
          <thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {footer}
    </div>
  );
}
export function TableToolbar({ search, onSearch, placeholder = "Search", filters = [] }: { search: string; onSearch: (v: string) => void; placeholder?: string; filters?: string[] }) {
  return (
    <div className="flt">
      <TextInput icon="search" value={search} onChange={onSearch} placeholder={placeholder} style={{ height: 32, width: 260 }} />
      {filters.map((f) => <Btn key={f} size="sm" iconRight="chevd">{f}</Btn>)}
      <div className="f1" />
      <Btn size="sm" icon="download" onClick={() => toast("Export started. We’ll email you the file.")}>Export</Btn>
    </div>
  );
}
export function Pager({ text }: { text: string }) {
  return (
    <div className="pg2"><span>{text}</span>
      <div className="row g6"><Btn size="sm" iconOnly icon="chevl" tip="Previous" /><Btn size="sm" variant="soft">1</Btn><Btn size="sm">2</Btn><Btn size="sm">3</Btn><Btn size="sm" iconOnly icon="chevr" tip="Next" /></div>
    </div>
  );
}

/* ---------- Overlays ---------- */
export function Modal({ open, onClose, width = 480, children }: { open: boolean; onClose: () => void; width?: number; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="modal" role="dialog" aria-modal style={{ width }} onMouseDown={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
}
export function ConfirmDialog({ open, title, desc, confirmLabel = "Delete", onConfirm, onClose }: {
  open: boolean; title: string; desc: string; confirmLabel?: string; onConfirm: () => void; onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} width={420}>
      <div style={{ padding: "22px 24px" }} className="col g12">
        <span className="ic2 r"><Icon name="trash" size={17} /></span>
        <div><h2 style={{ fontSize: 17 }}>{title}</h2><div className="sm mut" style={{ marginTop: 4, lineHeight: 1.5 }}>{desc}</div></div>
        <div className="row g8" style={{ justifyContent: "flex-end", marginTop: 6 }}>
          <Btn onClick={onClose}>Cancel</Btn>
          <Btn variant="danger" onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</Btn>
        </div>
      </div>
    </Modal>
  );
}
export function DropMenu({ trigger, items, align = "right" }: {
  trigger: (open: () => void) => React.ReactNode; items: ({ label: string; icon: IconName; danger?: boolean; onClick: () => void } | "divider")[]; align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open]);
  return (
    <div ref={ref} style={{ position: "relative", display: "inline-flex" }} onClick={(e) => e.stopPropagation()}>
      {trigger(() => setOpen((o) => !o))}
      {open && (
        <div className="menu-pop" style={{ top: "calc(100% + 4px)", [align]: 0 }}>
          {items.map((it, i) => it === "divider"
            ? <div key={i} className="divider" style={{ margin: "4px 0" }} />
            : <button key={i} className={clsx(it.danger && "dz")} onClick={() => { setOpen(false); it.onClick(); }}><Icon name={it.icon} size={14} />{it.label}</button>)}
        </div>
      )}
    </div>
  );
}

/* ---------- Toast ---------- */
let toastTimer: ReturnType<typeof setTimeout> | undefined;
const useToast = create<{ msg: string | null; show: (m: string) => void }>((set) => ({
  msg: null,
  show: (m) => {
    clearTimeout(toastTimer);
    set({ msg: m });
    toastTimer = setTimeout(() => set({ msg: null }), 2600);
  },
}));
export const toast = (m: string) => useToast.getState().show(m);
export function Toaster() {
  const msg = useToast((s) => s.msg);
  if (!msg) return null;
  return <div className="toast" role="status"><Icon name="checkc" size={16} color="#4ADE80" />{msg}</div>;
}
