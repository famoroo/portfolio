"use client";

import { useState } from "react";

import { dateKey, num } from "@/features/demo-kit/format";
import { PageTitle, btnPrimary, card, inputCls, labelCls, useFlash } from "@/features/demo-kit/ui";
import { items, machines, sum, type Daily, type Site } from "@/features/monitor/data";
import { useMonitor } from "@/features/monitor/store";

function Form({ date, site }: { date: string; site: Site }) {
    const { get, save, isEntered } = useMonitor();
    const [d, setD] = useState<Daily>(() => get(date, site));
    const [flash, setFlash] = useFlash();
    const setNum = (k: "inbound" | "outbound" | "hours", key: string, v: string) =>
        setD((x) => ({ ...x, [k]: { ...x[k], [key]: Math.max(0, Number(v) || 0) } }));
    const cell = `${inputCls} text-right`;

    return (
        <form onSubmit={(e) => { e.preventDefault(); save(date, site, d); setFlash(`${site}の数字を保存しました。ダッシュボードに反映されています`); }} className="grid grid-cols-1 gap-5">
            {flash}
            <section className={`${card} overflow-x-auto`}>
                <h2 className="mb-1 font-extrabold">入出荷量（t）</h2>
                <p className="mb-3 text-xs text-ink-soft">{isEntered(date, site) ? "入力済みの数字です。直して保存できます。" : "まだ入力されていません（デモでは目安の数字が入っています）。"}</p>
                <table className="w-full min-w-[420px] text-sm">
                    <thead className="text-left text-xs text-ink-soft"><tr><th className="py-2">品目</th><th className="py-2 pl-3">入荷</th><th className="py-2 pl-3">出荷</th></tr></thead>
                    <tbody>
                        {items.map((it) => (
                            <tr key={it}>
                                <td className="py-1.5 font-bold">{it}</td>
                                <td className="py-1.5 pl-3"><input type="number" step="0.1" min="0" value={d.inbound[it]} onChange={(e) => setNum("inbound", it, e.target.value)} className={cell} aria-label={`${it}の入荷量`} /></td>
                                <td className="py-1.5 pl-3"><input type="number" step="0.1" min="0" value={d.outbound[it]} onChange={(e) => setNum("outbound", it, e.target.value)} className={cell} aria-label={`${it}の出荷量`} /></td>
                            </tr>
                        ))}
                        <tr className="border-t border-navy/10 font-extrabold"><td className="py-2">合計</td><td className="py-2 pl-3 text-right">{num(sum(d.inbound), 1)}</td><td className="py-2 pl-3 text-right">{num(sum(d.outbound), 1)}</td></tr>
                    </tbody>
                </table>
            </section>
            <section className={`${card} grid grid-cols-1 gap-4`}>
                <h2 className="font-extrabold">設備の稼働</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {machines[site].map((m) => (
                        <div key={m}><label htmlFor={m} className={labelCls}>{m}（時間）</label><input id={m} type="number" min="0" max="24" step="0.5" value={d.hours[m]} onChange={(e) => setNum("hours", m, e.target.value)} className={cell} /></div>
                    ))}
                </div>
                <div><label htmlFor="stop" className={labelCls}>停止があった場合の理由</label><input id="stop" value={d.stop ?? ""} onChange={(e) => setD({ ...d, stop: e.target.value || undefined })} className={inputCls} placeholder="例：破砕機の刃の交換" /></div>
            </section>
            <div className="flex justify-end"><button type="submit" className={btnPrimary}>保存する</button></div>
        </form>
    );
}

export default function Input() {
    const { viewer } = useMonitor();
    const [date, setDate] = useState(dateKey(new Date()));
    const [site, setSite] = useState<Site>(viewer.sites[0]);
    const current = viewer.sites.includes(site) ? site : viewer.sites[0];

    return (
        <div className="grid grid-cols-1 gap-5">
            <PageTitle title="日次入力" lead={viewer.sites.length > 1 ? "全拠点の数字を入力できます。" : `${viewer.sites[0]}の数字だけ入力できます。`} />
            <div className="flex flex-wrap gap-3">
                <input type="date" value={date} max={dateKey(new Date())} onChange={(e) => e.target.value && setDate(e.target.value)} className={`${inputCls} w-auto`} aria-label="日付" />
                <div className="flex gap-1 rounded-xl bg-navy/5 p-1">
                    {viewer.sites.map((s) => (
                        <button key={s} type="button" onClick={() => setSite(s)} className={`rounded-lg px-4 py-1.5 text-sm font-bold transition ${current === s ? "bg-white text-brand shadow-sm" : "text-ink-muted"}`}>{s}</button>
                    ))}
                </div>
            </div>
            <Form key={`${date}${current}`} date={date} site={current} />
        </div>
    );
}
