"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { csvHeader, csvSample, itemList, kindLabels, siteList, statusInfo, statusOf, type ContractInput, type Kind, type Status } from "@/features/contract/data";
import { useContracts } from "@/features/contract/store";
import { KindBadge, LeftDays, StatusBadge } from "@/features/contract/ui";
import { downloadCsv, parseCsv, readTextFile } from "@/features/demo-kit/csv";
import { ymd } from "@/features/demo-kit/format";
import { Empty, PageTitle, btnGhost, btnPrimary, card, inputCls, useFlash } from "@/features/demo-kit/ui";

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** CSV の1行を契約データに。おかしな行はエラー文を返す */
function toInput(row: string[]): ContractInput | string {
    const [, partner, kind, items, sites, start, end, auto, price] = row.map((v) => (v ?? "").trim());
    const k = (Object.keys(kindLabels) as Kind[]).find((x) => kindLabels[x] === kind);
    if (!partner) return "取引先が空です";
    if (!k) return `契約区分「${kind}」は「収集運搬」か「処分」にしてください`;
    if (!DATE.test(start) || !DATE.test(end)) return "日付は 2026-04-01 の形で入れてください";
    if (start > end) return "終了日が開始日より前です";
    return {
        partner, kind: k,
        items: items.split(/[/／・]/).map((v) => v.trim()).filter(Boolean),
        sites: sites.split(/[/／・]/).map((v) => v.trim()).filter(Boolean),
        start, end, autoRenew: auto === "あり", price: price || "都度見積り", files: [],
    };
}

function ImportPanel({ onClose }: { onClose: () => void }) {
    const { importMany } = useContracts();
    const [rows, setRows] = useState<{ line: number; result: ContractInput | string }[]>([]);
    const [flash, setFlash] = useFlash();
    const ok = rows.filter((r) => typeof r.result !== "string");

    const load = (text: string) => {
        const data = parseCsv(text);
        const body = data[0]?.[1] === "取引先" ? data.slice(1) : data;
        setRows(body.map((r, i) => ({ line: i + 2, result: toInput(r) })));
    };

    return (
        <section className={`${card} animate-pop-in border-2 border-brand/30`}>
            {flash}
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h2 className="font-extrabold">CSVから取り込み</h2>
                    <p className="mt-1 text-sm text-ink-muted">Excelの契約台帳をCSVで保存して読み込むと、まとめて登録できます。登録前に内容を確認できます。</p>
                </div>
                <button type="button" onClick={onClose} className="text-xl text-ink-soft hover:text-navy" aria-label="閉じる">×</button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
                <label className={`${btnGhost} cursor-pointer`}>
                    ファイルを選ぶ
                    <input type="file" accept=".csv,text/csv" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) load(await readTextFile(f)); }} />
                </label>
                <button type="button" className={btnGhost} onClick={() => load(csvSample.map((r) => r.join(",")).join("\n") + "\n,株式会社テスト,回収,紙くず,本社工場,2026/4/1,2027-03-31,なし,")}>
                    サンプルで試す
                </button>
                <button type="button" className="px-2 text-sm font-bold text-brand hover:underline" onClick={() => downloadCsv("契約台帳_ひな形.csv", csvSample)}>
                    ひな形をダウンロード
                </button>
            </div>

            {rows.length > 0 && (
                <div className="mt-5">
                    <p className="mb-2 text-sm font-bold">
                        {rows.length}行のうち <span className="text-brand">{ok.length}行</span> を登録できます
                        {rows.length > ok.length && <span className="text-rose-600">（{rows.length - ok.length}行はエラー）</span>}
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-navy/10">
                        <table className="w-full min-w-[560px] text-sm">
                            <thead className="bg-paper text-left text-xs text-ink-soft">
                                <tr><th className="px-3 py-2">行</th><th className="px-3 py-2">取引先</th><th className="px-3 py-2">区分</th><th className="px-3 py-2">期間</th><th className="px-3 py-2">確認結果</th></tr>
                            </thead>
                            <tbody className="divide-y divide-navy/5">
                                {rows.map(({ line, result }) => typeof result === "string" ? (
                                    <tr key={line} className="bg-rose-50/60"><td className="px-3 py-2">{line}</td><td className="px-3 py-2" colSpan={3}>—</td><td className="px-3 py-2 font-bold text-rose-600">{result}</td></tr>
                                ) : (
                                    <tr key={line}><td className="px-3 py-2">{line}</td><td className="px-3 py-2 font-bold">{result.partner}</td><td className="px-3 py-2">{kindLabels[result.kind]}</td><td className="px-3 py-2">{ymd(result.start)}〜{ymd(result.end)}</td><td className="px-3 py-2 font-bold text-brand">OK</td></tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-4 flex justify-end">
                        <button
                            type="button"
                            disabled={!ok.length}
                            className={btnPrimary}
                            onClick={() => { const n = importMany(ok.map((r) => r.result as ContractInput)); setRows([]); setFlash(`${n}件を登録しました`); }}
                            >
                            OKの{ok.length}件を登録する
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}

export default function ContractList() {
    const { contracts } = useContracts();
    const [q, setQ] = useState("");
    const [kind, setKind] = useState<Kind | "">("");
    const [item, setItem] = useState("");
    const [site, setSite] = useState("");
    const [status, setStatus] = useState<Status | "">("");
    const [importing, setImporting] = useState(false);

    const list = useMemo(() => contracts
        .filter((c) => !q || `${c.partner}${c.no}`.includes(q))
        .filter((c) => !kind || c.kind === kind)
        .filter((c) => !item || c.items.includes(item))
        .filter((c) => !site || c.sites.includes(site))
        .filter((c) => !status || statusOf(c) === status)
        .sort((a, b) => a.end.localeCompare(b.end)), [contracts, q, kind, item, site, status]);

    const exportCsv = () => downloadCsv("契約一覧.csv", [
        csvHeader,
        ...list.map((c) => [c.no, c.partner, kindLabels[c.kind], c.items.join("/"), c.sites.join("/"), c.start, c.end, c.autoRenew ? "あり" : "なし", c.price]),
    ]);

    const select = "rounded-xl border border-navy/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand";

    return (
        <div className="grid grid-cols-1 gap-5">
            <PageTitle
                title="契約一覧"
                lead="終了日が近い順に並んでいます。"
                action={
                    <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={() => setImporting(!importing)} className={btnGhost}>CSV取り込み</button>
                        <button type="button" onClick={exportCsv} className={btnGhost}>表示中の{list.length}件をCSV出力</button>
                    </div>
                }
                />

            {importing && <ImportPanel onClose={() => setImporting(false)} />}

            <div className="grid grid-cols-2 gap-2 md:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))]">
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="取引先・契約番号で検索" className={`${inputCls} col-span-2 md:col-span-1`} aria-label="検索" />
                <select value={kind} onChange={(e) => setKind(e.target.value as Kind | "")} className={select} aria-label="契約区分">
                    <option value="">区分：すべて</option>
                    {(Object.keys(kindLabels) as Kind[]).map((k) => <option key={k} value={k}>{kindLabels[k]}</option>)}
                </select>
                <select value={status} onChange={(e) => setStatus(e.target.value as Status | "")} className={select} aria-label="状態">
                    <option value="">状態：すべて</option>
                    {(Object.keys(statusInfo) as Status[]).map((s) => <option key={s} value={s}>{statusInfo[s].label}</option>)}
                </select>
                <select value={item} onChange={(e) => setItem(e.target.value)} className={select} aria-label="品目">
                    <option value="">品目：すべて</option>
                    {itemList.map((v) => <option key={v}>{v}</option>)}
                </select>
                <select value={site} onChange={(e) => setSite(e.target.value)} className={select} aria-label="現場">
                    <option value="">現場：すべて</option>
                    {siteList.map((v) => <option key={v}>{v}</option>)}
                </select>
            </div>

            {list.length === 0 ? <Empty>条件に合う契約はありません。</Empty> : (
                <div className={`${card} overflow-x-auto !p-0`}>
                    <table className="w-full min-w-[760px] text-sm">
                        <thead className="border-b border-navy/10 text-left text-xs text-ink-soft">
                            <tr>
                                <th className="px-4 py-3">状態</th><th className="px-4 py-3">取引先</th><th className="px-4 py-3">区分</th>
                                <th className="px-4 py-3">品目</th><th className="px-4 py-3">現場</th><th className="px-4 py-3">終了日</th><th className="px-4 py-3">残り</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-navy/5">
                            {list.map((c) => (
                                <tr key={c.id} className="transition hover:bg-brand-light/40">
                                    <td className="px-4 py-3"><StatusBadge c={c} /></td>
                                    <td className="px-4 py-3">
                                        <Link href={`/demo/contract/${c.id}`} className="font-bold text-navy hover:text-brand">{c.partner}</Link>
                                        <span className="block text-xs text-ink-soft">{c.no}</span>
                                    </td>
                                    <td className="px-4 py-3"><KindBadge c={c} /></td>
                                    <td className="px-4 py-3 text-ink-muted">{c.items.join("・")}</td>
                                    <td className="px-4 py-3 text-ink-muted">{c.sites.join("・")}</td>
                                    <td className="px-4 py-3">{ymd(c.end)}</td>
                                    <td className="px-4 py-3"><LeftDays c={c} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
