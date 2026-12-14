"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { itemList, kindLabels, partners, siteList, templates, type Kind } from "@/features/contract/data";
import { useContracts } from "@/features/contract/store";
import { daysFromToday } from "@/features/demo-kit/format";
import { PageTitle, btnGhost, btnPrimary, card, inputCls, labelCls } from "@/features/demo-kit/ui";

function Chips({ all, value, onChange }: { all: string[]; value: string[]; onChange: (v: string[]) => void }) {
    return (
        <div className="flex flex-wrap gap-2">
            {all.map((v) => {
                const on = value.includes(v);
                return (
                    <button
                        key={v}
                        type="button"
                        aria-pressed={on}
                        onClick={() => onChange(on ? value.filter((x) => x !== v) : [...value, v])}
                        className={`rounded-full border px-3.5 py-1.5 text-sm font-bold transition ${on ? "border-brand bg-brand text-white" : "border-navy/15 bg-white text-ink-muted hover:border-brand"}`}
                        >
                        {on ? "✓ " : ""}{v}
                    </button>
                );
            })}
        </div>
    );
}

export default function NewContract() {
    const router = useRouter();
    const { create } = useContracts();
    const [partner, setPartner] = useState("");
    const [kind, setKind] = useState<Kind>("collect");
    const [items, setItems] = useState<string[]>([]);
    const [sites, setSites] = useState<string[]>([]);
    const [start, setStart] = useState(daysFromToday(0));
    const [end, setEnd] = useState(daysFromToday(364));
    const [autoRenew, setAutoRenew] = useState(true);
    const [price, setPrice] = useState("");
    const [files, setFiles] = useState<string[]>([]);
    const [error, setError] = useState("");

    const applyTemplate = (i: number) => {
        const t = templates[i].input;
        if (t.kind) setKind(t.kind);
        if (t.autoRenew !== undefined) setAutoRenew(t.autoRenew);
        if (t.price) setPrice(t.price);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!partner.trim() || !items.length || !sites.length) return setError("取引先・品目・現場を入力してください。");
        if (start > end) return setError("終了日は開始日より後にしてください。");
        const id = create({ partner: partner.trim(), kind, items, sites, start, end, autoRenew, price: price || "都度見積り", files });
        router.push(`/demo/contract/${id}?done=1`);
    };

    return (
        <form onSubmit={submit} className="grid grid-cols-1 gap-5">
            <PageTitle title="契約を登録" lead="ひな形を選ぶと、よく使う内容が入ります。" />

            <section className={card}>
                <p className={labelCls}>契約書のひな形</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {templates.map((t, i) => (
                        <button key={t.name} type="button" onClick={() => applyTemplate(i)} className="rounded-xl border border-navy/10 bg-paper px-4 py-3 text-left text-sm font-bold text-navy transition hover:border-brand hover:bg-brand-light/50">
                            📄 {t.name}
                        </button>
                    ))}
                </div>
            </section>

            <section className={`${card} grid grid-cols-1 gap-5`}>
                <div>
                    <label htmlFor="partner" className={labelCls}>取引先</label>
                    <input id="partner" list="partners" value={partner} onChange={(e) => setPartner(e.target.value)} className={inputCls} placeholder="例：株式会社グリーン運輸" />
                    <datalist id="partners">{partners.map((p) => <option key={p} value={p} />)}</datalist>
                </div>
                <fieldset>
                    <legend className={labelCls}>契約区分</legend>
                    <div className="flex gap-2">
                        {(Object.keys(kindLabels) as Kind[]).map((k) => (
                            <label key={k} className={`cursor-pointer rounded-xl border-2 px-5 py-2.5 text-sm font-bold transition ${kind === k ? "border-brand bg-brand-light/50 text-brand-dark" : "border-navy/10 text-ink-muted"}`}>
                                <input type="radio" name="kind" checked={kind === k} onChange={() => setKind(k)} className="sr-only" />
                                {kindLabels[k]}
                            </label>
                        ))}
                    </div>
                </fieldset>
                <div><p className={labelCls}>品目（複数選べます）</p><Chips all={itemList} value={items} onChange={setItems} /></div>
                <div><p className={labelCls}>現場（複数選べます）</p><Chips all={siteList} value={sites} onChange={setSites} /></div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div><label htmlFor="start" className={labelCls}>開始日</label><input id="start" type="date" value={start} onChange={(e) => setStart(e.target.value)} className={inputCls} /></div>
                    <div><label htmlFor="end" className={labelCls}>終了日</label><input id="end" type="date" value={end} onChange={(e) => setEnd(e.target.value)} className={inputCls} /></div>
                    <label className="flex items-center gap-2 self-end pb-3 text-sm font-bold">
                        <input type="checkbox" checked={autoRenew} onChange={(e) => setAutoRenew(e.target.checked)} className="h-4 w-4 accent-brand" />
                        自動更新あり
                    </label>
                </div>
                <div><label htmlFor="price" className={labelCls}>単価</label><input id="price" value={price} onChange={(e) => setPrice(e.target.value)} className={inputCls} placeholder="例：¥18,000 / 4tトラック1台" /></div>
                <div>
                    <label htmlFor="files" className={labelCls}>契約書PDF・許可証</label>
                    <input id="files" type="file" multiple accept=".pdf" onChange={(e) => setFiles([...files, ...Array.from(e.target.files ?? []).map((f) => f.name)])} className="block w-full text-sm text-ink-muted file:mr-3 file:rounded-lg file:border-0 file:bg-navy/5 file:px-3 file:py-2 file:font-bold file:text-navy" />
                    <p className="mt-1 text-xs text-ink-soft">デモのため、ファイルの中身は保存されません（ファイル名だけ記録します）。</p>
                    {files.length > 0 && <p className="mt-2 text-sm">📎 {files.join("、")}</p>}
                </div>
            </section>

            {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600">{error}</p>}
            <div className="flex justify-end gap-3">
                <Link href="/demo/contract/list" className={btnGhost}>キャンセル</Link>
                <button type="submit" className={btnPrimary}>登録する</button>
            </div>
        </form>
    );
}
