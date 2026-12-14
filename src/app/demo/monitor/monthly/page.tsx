"use client";

import { useMemo } from "react";

import { LineChart, SERIES } from "@/features/demo-kit/charts";
import { downloadCsv } from "@/features/demo-kit/csv";
import { dateKey, num } from "@/features/demo-kit/format";
import { PageTitle, btnGhost, card } from "@/features/demo-kit/ui";
import { sites, sum } from "@/features/monitor/data";
import { useMonitor } from "@/features/monitor/store";

export default function Monthly() {
    const { get, viewer } = useMonitor();
    const rows = useMemo(() => {
        const today = new Date();
        return Array.from({ length: 6 }, (_, i) => {
            const first = new Date(today.getFullYear(), today.getMonth() - 5 + i, 1);
            const last = i === 5 ? today.getDate() : new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
            const days = Array.from({ length: last }, (_, k) => dateKey(new Date(first.getFullYear(), first.getMonth(), k + 1)));
            const label = `${first.getFullYear()}年${first.getMonth() + 1}月`;
            const per = viewer.sites.map((s) => ({
                s,
                inb: days.reduce((a, dt) => a + sum(get(dt, s).inbound), 0),
                outb: days.reduce((a, dt) => a + sum(get(dt, s).outbound), 0),
            }));
            return { label, short: `${first.getMonth() + 1}月`, partial: i === 5, per };
        });
    }, [get, viewer]);

    const exportCsv = () => downloadCsv("月次集計.csv", [
        ["月", ...viewer.sites.flatMap((s) => [`${s} 入荷(t)`, `${s} 出荷(t)`])],
        ...rows.map((r) => [r.label, ...r.per.flatMap((p) => [num(p.inb, 1).replace(/,/g, ""), num(p.outb, 1).replace(/,/g, "")])]),
    ]);

    return (
        <div className="grid grid-cols-1 gap-5">
            <PageTitle title="月次集計" lead="日々の入力から、月ごとの合計を自動で集計します。Excelでの集計作業は不要です。" action={<button type="button" onClick={exportCsv} className={btnGhost}>CSVで出力</button>} />
            <section className={card}>
                <h2 className="mb-3 font-extrabold">月別の入荷量（t）</h2>
                <LineChart labels={rows.map((r) => r.short)} series={viewer.sites.map((s, i) => ({ name: s, color: SERIES[sites.indexOf(s)], values: rows.map((r) => r.per[i].inb) }))} unit="t" />
                <p className="mt-2 text-xs text-ink-soft">※ 今月は今日までの合計です。</p>
            </section>
            <section className={`${card} overflow-x-auto`}>
                <table className="w-full min-w-[560px] text-sm">
                    <thead className="border-b border-navy/10 text-right text-xs text-ink-soft">
                        <tr><th className="py-2 text-left">月</th>{viewer.sites.map((s) => <th key={s} className="py-2 pl-3" colSpan={2}>{s}<span className="block font-normal">入荷 ／ 出荷</span></th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-navy/5 text-right">
                        {rows.map((r) => (
                            <tr key={r.label}>
                                <td className="py-2.5 text-left font-bold">{r.label}{r.partial && <span className="ml-1 text-xs font-normal text-ink-soft">（途中）</span>}</td>
                                {r.per.flatMap((p) => [
                                    <td key={`${p.s}i`} className="py-2.5 pl-3 font-bold">{num(p.inb)}</td>,
                                    <td key={`${p.s}o`} className="py-2.5 pl-2 text-ink-muted">{num(p.outb)}</td>,
                                ])}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
}
