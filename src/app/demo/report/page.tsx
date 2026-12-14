"use client";

import { useState } from "react";

import { LineChart, SERIES, ShareBars } from "@/features/demo-kit/charts";
import { downloadCsv, parseCsv, readTextFile } from "@/features/demo-kit/csv";
import { num } from "@/features/demo-kit/format";
import { Badge, btnGhost, btnPrimary, card } from "@/features/demo-kit/ui";
import { monthLabel, parse, plTable, plTrend, samplePl, sampleShip, shipTables, type Parsed } from "@/features/report/data";

const th = "px-3 py-2 text-right font-bold";
const td = "px-3 py-2 text-right tabular-nums";

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
    return (
        <section className={`${card} animate-pop-in`}>
            <h2 className="mb-4 flex items-center gap-2.5 font-extrabold">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-sm text-white">{n}</span>
                {title}
            </h2>
            {children}
        </section>
    );
}

function PlReport({ p }: { p: Extract<Parsed, { kind: "pl" }> }) {
    const trend = plTrend(p.rows);
    const [month, setMonth] = useState(trend.months[trend.months.length - 1]);
    const t = plTable(p.rows, month);
    const man = (v: number) => num(v / 1000);

    const save = () => downloadCsv(`部門別損益表_${month}.csv`, [
        [`部門別損益表 ${month}（単位：千円）`],
        ["科目", ...t.cols],
        ...t.lines.map((l) => [l.label, ...l.values.map((v) => Math.round(v / 1000))]),
        [],
        ["営業利益の推移（千円）", ...trend.months.map(monthLabel)],
        ...trend.depts.map((d) => [d, ...trend.months.map((m) => Math.round(trend.op(m, d) / 1000))]),
        ["合計", ...trend.months.map((m) => Math.round(trend.op(m, null) / 1000))],
    ]);

    return (
        <Step n={3} title="できあがった帳票">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1 rounded-xl bg-navy/5 p-1">
                    {trend.months.map((m) => (
                        <button key={m} type="button" onClick={() => setMonth(m)} className={`rounded-lg px-3 py-1.5 text-sm font-bold ${month === m ? "bg-white text-brand shadow-sm" : "text-ink-muted"}`}>{monthLabel(m)}</button>
                    ))}
                </div>
                <button type="button" onClick={save} className={btnPrimary}>Excelで開けるCSVを保存</button>
            </div>

            <h3 className="mb-2 text-sm font-extrabold">部門別損益表（{month.replace("-", "年")}月・単位：千円）</h3>
            <div className="overflow-x-auto rounded-xl border border-navy/10">
                <table className="w-full min-w-[620px] text-sm">
                    <thead className="bg-navy text-white"><tr><th className="px-3 py-2 text-left">科目</th>{t.cols.map((c) => <th key={c} className={th}>{c}</th>)}</tr></thead>
                    <tbody className="divide-y divide-navy/5">
                        {t.lines.map((l) => (
                            <tr key={l.label} className={l.strong ? "bg-brand-light/50 font-extrabold" : ""}>
                                <td className="px-3 py-2 text-left">{l.label}</td>
                                {l.values.map((v, i) => <td key={t.cols[i]} className={`${td} ${v < 0 ? "text-rose-600" : ""} ${i === t.cols.length - 1 ? "bg-navy/[0.03] font-bold" : ""}`}>{v < 0 ? "△" : ""}{man(Math.abs(v))}</td>)}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <h3 className="mb-2 mt-8 text-sm font-extrabold">全社の売上高と営業利益の推移（円）</h3>
            <LineChart
                labels={trend.months.map(monthLabel)}
                series={[
                    { name: "売上高", color: SERIES[0], values: trend.months.map((m) => trend.sales(m)) },
                    { name: "営業利益", color: SERIES[1], values: trend.months.map((m) => trend.op(m, null)) },
                ]}
                unit="円"
                />
            <div className="mt-4 overflow-x-auto rounded-xl border border-navy/10">
                <table className="w-full min-w-[560px] text-sm">
                    <thead className="bg-paper text-xs text-ink-soft"><tr><th className="px-3 py-2 text-left">営業利益（千円）</th>{trend.months.map((m) => <th key={m} className={th}>{monthLabel(m)}</th>)}</tr></thead>
                    <tbody className="divide-y divide-navy/5">
                        {[...trend.depts, null].map((d) => (
                            <tr key={d ?? "all"} className={d === null ? "font-extrabold" : ""}>
                                <td className="px-3 py-2 text-left">{d ?? "合計"}</td>
                                {trend.months.map((m) => { const v = trend.op(m, d); return <td key={m} className={`${td} ${v < 0 ? "text-rose-600" : ""}`}>{v < 0 ? "△" : ""}{man(Math.abs(v))}</td>; })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Step>
    );
}

function ShipReport({ p }: { p: Extract<Parsed, { kind: "ship" }> }) {
    const [site, setSite] = useState("");
    const t = shipTables(p.rows, site);
    const sites = t.siteRows.map((r) => r.label);

    const save = () => downloadCsv(`入出荷推移表${site ? `_${site}` : ""}.csv`, [
        [`品目別の入荷推移（t）${site ? ` ${site}` : " 全拠点"}`],
        ["大分類", "品目", ...t.months.map(monthLabel), "合計"],
        ...t.itemRows.map((r) => [r.sub ? "" : r.group, r.label, ...r.values.map((v) => num(v, 1).replace(/,/g, "")), num(r.values.reduce((a, b) => a + b, 0), 1).replace(/,/g, "")]),
        [],
        ["ランク別の構成比（%）", ...t.rankNames],
        ...t.share.map((r) => { const tot = r.values.reduce((a, b) => a + b, 0) || 1; return [r.label, ...r.values.map((v) => num((v / tot) * 100, 1))]; }),
    ]);

    return (
        <Step n={3} title="できあがった帳票">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1 rounded-xl bg-navy/5 p-1">
                    {["", ...sites].map((s) => (
                        <button key={s || "all"} type="button" onClick={() => setSite(s)} className={`rounded-lg px-3 py-1.5 text-sm font-bold ${site === s ? "bg-white text-brand shadow-sm" : "text-ink-muted"}`}>{s || "全拠点"}</button>
                    ))}
                </div>
                <button type="button" onClick={save} className={btnPrimary}>Excelで開けるCSVを保存</button>
            </div>

            <h3 className="mb-2 text-sm font-extrabold">品目別の入荷推移（t）</h3>
            <div className="overflow-x-auto rounded-xl border border-navy/10">
                <table className="w-full min-w-[640px] text-sm">
                    <thead className="bg-navy text-white"><tr><th className="px-3 py-2 text-left">品目</th>{t.months.map((m) => <th key={m} className={th}>{monthLabel(m)}</th>)}<th className={th}>合計</th></tr></thead>
                    <tbody className="divide-y divide-navy/5">
                        {t.itemRows.map((r) => (
                            <tr key={r.label} className={r.sub ? "bg-brand-light/50 font-extrabold" : ""}>
                                <td className={`px-3 py-2 text-left ${r.sub ? "" : "pl-6"}`}>{r.label}</td>
                                {r.values.map((v, i) => <td key={t.months[i]} className={td}>{num(v, 1)}</td>)}
                                <td className={`${td} bg-navy/[0.03] font-bold`}>{num(r.values.reduce((a, b) => a + b, 0), 1)}</td>
                            </tr>
                        ))}
                        <tr className="bg-navy/5 font-extrabold"><td className="px-3 py-2 text-left">総合計</td>{t.total.map((v, i) => <td key={t.months[i]} className={td}>{num(v, 1)}</td>)}<td className={td}>{num(t.total.reduce((a, b) => a + b, 0), 1)}</td></tr>
                    </tbody>
                </table>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8">
                <div className="min-w-0">
                    <h3 className="mb-2 text-sm font-extrabold">拠点別の入荷推移（t）</h3>
                    <LineChart labels={t.months.map(monthLabel)} series={t.siteRows.slice(0, 3).map((r, i) => ({ name: r.label, color: SERIES[i], values: r.values }))} unit="t" />
                </div>
                <div className="min-w-0">
                    <h3 className="mb-2 text-sm font-extrabold">ランク別の入荷構成比（6か月合計）</h3>
                    <ShareBars rows={t.share} parts={t.rankNames.slice(0, 3).map((n, i) => ({ name: n, color: SERIES[i] }))} />
                    <table className="mt-4 w-full text-sm">
                        <thead className="text-xs text-ink-soft"><tr><th className="py-1 text-left">拠点</th>{t.rankNames.map((n) => <th key={n} className="py-1 text-right">{n}</th>)}</tr></thead>
                        <tbody>
                            {t.share.map((r) => { const tot = r.values.reduce((a, b) => a + b, 0) || 1; return (
                                <tr key={r.label}><td className="py-1 font-bold">{r.label}</td>{r.values.map((v, i) => <td key={t.rankNames[i]} className="py-1 text-right tabular-nums">{num((v / tot) * 100, 1)}%</td>)}</tr>
                            ); })}
                        </tbody>
                    </table>
                </div>
            </div>
        </Step>
    );
}

export default function ReportTool() {
    const [source, setSource] = useState<{ name: string; data: string[][] } | null>(null);
    const [result, setResult] = useState<Parsed | null>(null);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const [took, setTook] = useState(0);

    const load = (name: string, text: string) => {
        setResult(null);
        setError("");
        setSource({ name, data: parseCsv(text) });
    };

    const build = () => {
        if (!source) return;
        setBusy(true);
        const t0 = performance.now();
        // 「作っている感じ」を少しだけ見せる
        setTimeout(() => {
            const r = parse(source.data);
            if (typeof r === "string") setError(r);
            else { setResult(r); setTook(performance.now() - t0 - 500); }
            setBusy(false);
        }, 500);
    };

    return (
        <div className="grid grid-cols-1 gap-5">
            <div>
                <h1 className="text-2xl font-extrabold">CSVを読み込むだけで、毎月の帳票ができあがります</h1>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    会計ソフトや基幹システムから出したCSVを読み込むと、部門別の損益表や入出荷の推移表を自動で作ります。
                    毎月Excelに貼り付けて作り直す作業がなくなります。データはこのブラウザの中だけで処理され、どこにも送信されません。
                </p>
            </div>

            <Step n={1} title="CSVを用意する">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <button type="button" onClick={() => load("損益データ_サンプル.csv", samplePl())} className="rounded-xl border-2 border-navy/10 p-4 text-left transition hover:border-brand hover:bg-brand-light/40">
                        <p className="font-extrabold text-navy">📊 損益データのサンプル</p>
                        <p className="mt-1 text-xs text-ink-muted">会計ソフトの部門別・科目別データ（6か月分）</p>
                    </button>
                    <button type="button" onClick={() => load("入出荷データ_サンプル.csv", sampleShip())} className="rounded-xl border-2 border-navy/10 p-4 text-left transition hover:border-brand hover:bg-brand-light/40">
                        <p className="font-extrabold text-navy">🚚 入出荷データのサンプル</p>
                        <p className="mt-1 text-xs text-ink-muted">拠点・品目・ランク別の入荷量（6か月分）</p>
                    </button>
                    <label className="cursor-pointer rounded-xl border-2 border-dashed border-navy/15 p-4 transition hover:border-brand hover:bg-brand-light/40">
                        <p className="font-extrabold text-navy">📁 自分のCSVを選ぶ</p>
                        <p className="mt-1 text-xs text-ink-muted">サンプルと同じ列の形なら読み込めます</p>
                        <input type="file" accept=".csv,text/csv" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) load(f.name, await readTextFile(f)); }} />
                    </label>
                </div>
                <p className="mt-3 text-xs text-ink-soft">
                    列の形：
                    <button type="button" className="mx-1 font-bold text-brand hover:underline" onClick={() => downloadCsv("損益データ_サンプル.csv", parseCsv(samplePl()))}>損益データ</button>／
                    <button type="button" className="mx-1 font-bold text-brand hover:underline" onClick={() => downloadCsv("入出荷データ_サンプル.csv", parseCsv(sampleShip()))}>入出荷データ</button>
                    のサンプルをダウンロードできます。
                </p>
            </Step>

            {source && (
                <Step n={2} title="読み込んだデータを確認して、帳票を作る">
                    <p className="mb-3 flex flex-wrap items-center gap-2 text-sm"><Badge tone="navy">{source.name}</Badge><span className="text-ink-muted">{num(Math.max(source.data.length - 1, 0))}行</span></p>
                    <div className="overflow-x-auto rounded-xl border border-navy/10">
                        <table className="w-full min-w-[480px] text-xs">
                            <thead className="bg-paper text-ink-soft"><tr>{source.data[0]?.map((h, i) => <th key={i} className="px-3 py-2 text-left">{h}</th>)}</tr></thead>
                            <tbody className="divide-y divide-navy/5">
                                {source.data.slice(1, 5).map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j} className="px-3 py-1.5">{v}</td>)}</tr>)}
                                <tr><td colSpan={source.data[0]?.length} className="px-3 py-1.5 text-center text-ink-soft">…</td></tr>
                            </tbody>
                        </table>
                    </div>
                    {error && <p className="mt-3 rounded-xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600">{error}</p>}
                    <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                        {result && <span className="text-sm font-bold text-brand">✓ {num(source.data.length - 1)}行を集計しました（{took < 100 ? "0.1秒もかかりません" : `${num(took / 1000, 1)}秒`}）</span>}
                        <button type="button" onClick={build} disabled={busy} className={result ? btnGhost : btnPrimary}>{busy ? "作成中…" : result ? "作り直す" : "帳票を作成する"}</button>
                    </div>
                </Step>
            )}

            {result?.kind === "pl" && <PlReport p={result} />}
            {result?.kind === "ship" && <ShipReport p={result} />}

            {result && (
                <p className="rounded-xl bg-white/70 px-4 py-3 text-xs leading-relaxed text-ink-muted">
                    ※ 実際のツールでは、罫線・色・印刷設定まで整えたExcelファイルで出力します。帳票の種類やレイアウトは、お使いの方のご要望に合わせて作ります。
                </p>
            )}
        </div>
    );
}
