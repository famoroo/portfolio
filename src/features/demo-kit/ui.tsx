"use client";

import { useEffect, useState } from "react";

export const card = "rounded-2xl bg-white p-5 shadow-[0_10px_30px_rgba(30,50,80,.06)] md:p-6";
export const inputCls = "w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";
export const labelCls = "mb-1.5 block text-sm font-bold text-navy";
export const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-brand/25 transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50";
export const btnGhost = "inline-flex items-center justify-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-2.5 text-sm font-bold text-navy transition hover:border-brand hover:text-brand";

export function PageTitle({ title, lead, action }: { title: string; lead?: string; action?: React.ReactNode }) {
    return (
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
                <h1 className="text-2xl font-extrabold">{title}</h1>
                {lead && <p className="mt-1 text-sm text-ink-muted">{lead}</p>}
            </div>
            {action}
        </div>
    );
}

const tones = {
    green: "bg-brand-light text-brand-dark",
    amber: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    red: "bg-rose-50 text-rose-600 ring-1 ring-rose-200",
    gray: "bg-slate-100 text-slate-600",
    navy: "bg-navy/5 text-navy",
    blue: "bg-sky-50 text-sky-700",
} as const;
export type Tone = keyof typeof tones;

export function Badge({ tone = "gray", children }: { tone?: Tone; children: React.ReactNode }) {
    return <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold ${tones[tone]}`}>{children}</span>;
}

export function Stat({ label, value, unit, tone = "navy", note }: { label: string; value: string | number; unit?: string; tone?: "navy" | "amber" | "red" | "green"; note?: string }) {
    const color = { navy: "text-navy", amber: "text-amber-500", red: "text-rose-500", green: "text-brand" }[tone];
    return (
        <div className="rounded-2xl bg-white p-4 shadow-[0_10px_30px_rgba(30,50,80,.06)] md:p-5">
            <p className="text-xs font-bold text-ink-soft">{label}</p>
            <p className={`mt-1.5 text-2xl font-extrabold md:text-3xl ${color}`}>
                {value}
                {unit && <span className="ml-1 text-sm font-bold text-ink-soft">{unit}</span>}
            </p>
            {note && <p className="mt-1 text-xs text-ink-soft">{note}</p>}
        </div>
    );
}

/** 操作のあとに出る「〜しました」 */
export function useFlash() {
    const [msg, setMsg] = useState("");
    useEffect(() => {
        if (!msg) return;
        const t = setTimeout(() => setMsg(""), 4000);
        return () => clearTimeout(t);
    }, [msg]);
    const node = msg ? (
        <div className="animate-pop-in fixed inset-x-4 bottom-6 z-50 mx-auto max-w-md rounded-xl bg-navy px-5 py-3.5 text-center text-sm font-bold text-white shadow-2xl" role="status">
            ✓ {msg}
        </div>
    ) : null;
    return [node, setMsg] as const;
}

/** デモの試し方 */
export function HowTo({ steps }: { steps: string[] }) {
    return (
        <section className="rounded-2xl border-2 border-dashed border-brand/40 bg-brand-light/40 p-5">
            <h2 className="font-extrabold text-brand-dark">デモの試し方</h2>
            <ol className="mt-3 grid grid-cols-1 gap-2 text-sm leading-relaxed md:grid-cols-3">
                {steps.map((s, i) => (
                    <li key={s} className="flex gap-2 rounded-xl bg-white p-3">
                        <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>
                        <span>{s}</span>
                    </li>
                ))}
            </ol>
        </section>
    );
}

export function Empty({ children }: { children: React.ReactNode }) {
    return <p className="rounded-2xl border border-dashed border-navy/15 bg-white/60 p-8 text-center text-sm text-ink-soft">{children}</p>;
}
