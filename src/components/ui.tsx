"use client";

import { useEffect, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { brand } from "@/design-language/brand";

type IconName = "home" | "dumbbell" | "chart" | "person" | "arrow" | "check" | "menu";

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" />,
    dumbbell: <><path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12" /></>,
    chart: <><path d="M4 19V5M4 19h16" /><path d="m7 15 3-3 3 2 5-6" /></>,
    person: <><circle cx="12" cy="7" r="3" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export function Button({ variant = "primary", children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "quiet" }) {
  const classes = variant === "primary" ? "btn-primary" : variant === "secondary" ? "btn-secondary" : "icon-button";
  return <button className={classes + (className ? " " + className : "")} {...props}>{children}</button>;
}

export function TextInput({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className="block text-sm font-semibold text-text"><span>{label}</span><input className="field mt-2 w-full font-normal" {...props} /></label>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) { return <section className={"panel " + className}>{children}</section>; }
export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) { return <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2 className="mt-2 text-2xl font-bold tracking-tight text-text">{title}</h2>{description && <p className="mt-2 max-w-xl text-sm leading-6 text-textMuted">{description}</p>}</div>; }
export function ProgressBar({ value, label }: { value: number; label?: string }) { return <div aria-label={label} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-surfaceMuted"><div className="h-full rounded-full bg-primary transition-[width]" style={{ width: Math.max(0, Math.min(100, value)) + "%" }} /></div>; }
export function SegmentedControl({ options, value, onChange }: { options: readonly string[]; value: string; onChange: (value: string) => void }) { return <div className="grid grid-cols-3 rounded-[var(--radius-control)] border border-border bg-surface p-1" role="tablist">{options.map(option => <button key={option} role="tab" aria-selected={option === value} onClick={() => onChange(option)} className={"rounded-lg px-3 py-2 text-sm font-semibold transition " + (option === value ? "bg-primary text-onPrimary" : "text-textMuted hover:bg-surfaceMuted")}>{option}</button>)}</div>; }

export function AppHeader() { return <header className="sticky top-0 z-20 border-b border-border/80 bg-background/95 backdrop-blur"><div className="mx-auto flex max-w-[var(--layout-content-max)] items-center justify-between px-4 py-3 sm:px-6"><a href="/" className="flex items-center gap-2 font-bold tracking-tight text-primary"><img src={brand.assets.logoMark} alt="" className="h-8 w-8" />{brand.product.name} <span className="hidden text-xs font-normal text-textMuted sm:inline">{brand.product.attribution}</span></a><button className="icon-button" aria-label="Open menu"><Icon name="menu" /></button></div></header>; }

export function BottomNav({ active, onNavigate, disabled = false }: { active: "Today" | "Train" | "Progress" | "You"; onNavigate?: (destination: "Today" | "Train" | "Progress" | "You") => void; disabled?: boolean }) { const items = [{ label: "Today", icon: "home" }, { label: "Train", icon: "dumbbell" }, { label: "Progress", icon: "chart" }, { label: "You", icon: "person" }] as const; return <nav aria-label="Primary navigation" aria-hidden={disabled} className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background px-2 pb-[env(safe-area-inset-bottom)] pt-2 md:hidden"><div className="mx-auto grid max-w-md grid-cols-4">{items.map(item => <button key={item.label} type="button" disabled={disabled} onClick={() => onNavigate?.(item.label)} aria-current={active === item.label ? "page" : undefined} className={"flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold transition-colors " + (active === item.label ? "bg-surfaceMuted text-primary" : "text-textMuted hover:bg-surfaceMuted")}><Icon name={item.icon} size={19} /><span>{item.label}</span></button>)}</div></nav>; }
export function Alert({ tone = "info", children }: { tone?: "info" | "success" | "warning" | "danger"; children: ReactNode }) { return <div role={tone === "danger" ? "alert" : "status"} className={"rounded-[var(--radius-control)] border p-4 text-sm leading-6 " + (tone === "success" ? "border-success/40 bg-success/10 text-success" : tone === "warning" ? "border-warning/40 bg-warning/10 text-warning" : tone === "danger" ? "border-danger/40 bg-danger/10 text-danger" : "border-border bg-surfaceMuted text-text")}>{children}</div>; }
export function Dialog({ title, children, onClose, fullScreenOnMobile = false }: { title: string; children: ReactNode; onClose: () => void; fullScreenOnMobile?: boolean }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onCloseRef.current(); if (event.key === "Tab" && dialogRef.current) { const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button, a[href], input, select, textarea, [tabindex]:not([tabindex=\"-1\")]")); if (!focusable.length) return; const first = focusable[0]; const last = focusable[focusable.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } } };
    document.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", onKeyDown); previousFocus?.focus(); };
  }, []);
  return <div className="fixed inset-0 z-50 bg-text/70 p-0 sm:grid sm:place-items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="dialog-title" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><div ref={dialogRef} className={(fullScreenOnMobile ? "h-[100dvh] sm:h-auto " : "") + "flex w-full max-w-2xl flex-col overflow-hidden rounded-none bg-surface shadow-[var(--shadow-popover)] sm:max-h-[calc(100dvh-2rem)] sm:rounded-[var(--radius-card)]"} onMouseDown={event => event.stopPropagation()}><div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-4 py-4 sm:px-6"><h2 id="dialog-title" className="text-xl font-bold text-text">{title}</h2><button ref={closeRef} className="icon-button" onClick={onClose} aria-label="Close dialog">×</button></div><div className="min-h-0 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">{children}</div></div></div>;
}
export function LoadingSkeleton({ className = "h-4 w-full" }: { className?: string }) { return <div aria-hidden="true" className={"animate-pulse rounded-lg bg-surfaceMuted " + className} />; }
export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) { return <div className="rounded-[var(--radius-card)] border border-dashed border-border p-8 text-center"><h3 className="font-bold text-text">{title}</h3><p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-textMuted">{description}</p>{action && <div className="mt-5">{action}</div>}</div>; }
export function ChartFrame({ title, summary, children }: { title: string; summary: string; children: ReactNode }) { return <figure className="rounded-[var(--radius-card)] border border-border bg-surface p-4"><figcaption><h3 className="font-bold text-text">{title}</h3><p className="mt-1 text-sm text-textMuted">{summary}</p></figcaption><div className="mt-4">{children}</div></figure>; }
