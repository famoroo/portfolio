"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { BarChart, LineChart, SERIES } from "@/features/demo-kit/charts";
import { num, ymd } from "@/features/demo-kit/format";
import { HowTo, PageTitle, Stat, btnPrimary, card } from "@/features/demo-kit/ui";
import { PLANNED_HOURS, items, machines, pastDays, sites, sum, type Item } from "@/features/monitor/data";
import { useMonitor } from "@/features/monitor/store";

const select = "rounded-xl border border-navy/15 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-brand";

export default function Dashboard() {
    const { get, viewer } = useMonitor();
    const [span, setSpan] = useState(30);
    const [item, setItem] = useState<Item | "">("");
    const visible = viewer.sites;
    // 色は拠点ごとに固定（絞り込んでも色が変わらないように）
    const colorOf = (s: string) => SERIES[sites.indexOf(s as (typeof sites)[number])];

    const data = useMemo(() => {
        const days = pastDays(span * 2);
        const cur = days.slice(span);
        const prev = days.slice(0, span);
        const inb = (date: string, site: (typeof sites)[number]) => {
            const d = get(date, site);
            return item ? d.inbound[item] : sum(d.inbound);
        };
        const outb = (date: string, site: (typeof sites)[number]) => {
            const d = get(date, site);
            return item ? d.outbound[item] : sum(d.outbound);
        };
        const total = (ds: string[], f: typeof inb) => ds.reduce((a, dt) => a + visible.reduce((b, s) => b + f(dt, s), 0), 0);
        let run = 0;
        let plan = 0;
        const stops: { date: string; site: string; text: string }[] = [];
        for (const dt of cur) for (const s of visible) {
            const d = get(dt, s);
            run += sum(d.hours);
            plan += PLANNED_HOURS(dt) * machines[s].length;
            if (d.stop) stops.push({ date: dt, site: s, text: d.stop });
        }
        return {
            cur,
            inNow: total(cur, inb),
            inPrev: total(prev, inb),
            outNow: total(cur, outb),
            rate: plan ? (run / plan) * 100 : 0,
            daily: visible.map((s) => ({ name: s, color: colorOf(s), values: cur.map((dt) => inb(dt, s)) })),
            byItem: visible.map((s) => ({ name: s, color: colorOf(s), values: items.map((it) => cur.reduce((a, dt) => a + get(dt, s).inbound[it], 0)) })),
            table: visible.map((s) => ({ s, vals: items.map((it) => cur.reduce((a, dt) => a + get(dt, s).inbound[it], 0)) })),
            stops: stops.reverse(),
        };
    }, [get, span, item, visible]);

    const diff = data.inPrev ? ((data.inNow - data.inPrev) / data.inPrev) * 100 : 0;

    return (
        <div className="grid grid-cols-1 gap-5">
            <PageTitle
                title="ダッシュボード"
                lead={viewer.sites.length === sites.length ? "全拠点の入出荷量と設備の稼働状況です。" : `${viewer.sites.join("・")}の数字だけが表示されています。`}
                action={<Link href="/demo/monitor/input" className={btnPrimary}>今日の数字を入力</Link>}
                />
            <HowTo steps={[
                "グラフの上をなぞると、日ごとの数字が出ます。品目や期間も切り替えられます。",
                "「日次入力」で今日の入荷量を大きく変えて保存し、グラフが変わるのを見てください。",
                "右上で港倉庫の中村さんに切り替えると、自分の拠点だけ見えるようになります。",
            ]} />

            <div className="flex flex-wrap gap-2">
                <select value={span} onChange={(e) => setSpan(Number(e.target.value))} className={select} aria-label="期間">
                    <option value={14}>過去14日</option><option value={30}>過去30日</option><option value={60}>過去60日</option>
                </select>
                <select value={item} onChange={(e) => setItem(e.target.value as Item | "")} className={select} aria-label="品目">
                    <option value="">品目：すべて</option>
                    {items.map((it) => <option key={it}>{it}</option>)}
                </select>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                <Stat label="入荷量" value={num(data.inNow)} unit="t" note={`過去${span}日`} />
                <Stat label="前の期間と比べて" value={`${diff >= 0 ? "+" : ""}${num(diff, 1)}`} unit="%" tone={diff >= 0 ? "green" : "red"} note={`前の${span}日：${num(data.inPrev)}t`} />
                <Stat label="出荷量" value={num(data.outNow)} unit="t" />
                <Stat label="設備の稼働率" value={num(data.rate, 1)} unit="%" tone={data.rate >= 90 ? "green" : "amber"} note="予定時間に対する稼働時間" />
            </div>

            <section className={card}>
                <h2 className="mb-3 font-extrabold">日別の入荷量（t）</h2>
                <LineChart labels={data.cur.map((d) => `${Number(d.slice(5, 7))}/${Number(d.slice(8))}`)} series={data.daily} unit="t" />
            </section>

            <div className="grid grid-cols-1 gap-5">
                <section className={`${card} min-w-0`}>
                    <h2 className="mb-3 font-extrabold">品目別の入荷量（t）</h2>
                    <BarChart labels={[...items]} series={data.byItem} unit="t" />
                </section>
                <section className={`${card} min-w-0 overflow-x-auto`}>
                    <h2 className="mb-3 font-extrabold">拠点 × 品目（t）</h2>
                    <table className="w-full min-w-[420px] text-sm">
                        <thead className="border-b border-navy/10 text-right text-xs text-ink-soft">
                            <tr><th className="py-2 text-left">拠点</th>{items.map((it) => <th key={it} className="py-2 pl-2">{it}</th>)}<th className="py-2 pl-2">合計</th></tr>
                        </thead>
                        <tbody className="divide-y divide-navy/5 text-right">
                            {data.table.map((r) => (
                                <tr key={r.s}>
                                    <td className="py-2.5 text-left font-bold"><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm" style={{ background: colorOf(r.s) }} />{r.s}</td>
                                    {r.vals.map((v, i) => <td key={items[i]} className="py-2.5 pl-2">{num(v)}</td>)}
                                    <td className="py-2.5 pl-2 font-extrabold">{num(r.vals.reduce((a, b) => a + b, 0))}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <h3 className="mb-2 mt-6 text-sm font-extrabold">設備の停止（過去{span}日）</h3>
                    <ul className="grid gap-1.5 text-sm">
                        {data.stops.length ? data.stops.slice(0, 5).map((s) => (
                            <li key={`${s.date}${s.site}`} className="flex gap-3"><span className="w-24 text-xs text-ink-soft">{ymd(s.date)}</span><b>{s.site}</b><span className="text-ink-muted">{s.text}</span></li>
                        )) : <li className="text-ink-soft">停止はありません。</li>}
                    </ul>
                </section>
            </div>
        </div>
    );
}
