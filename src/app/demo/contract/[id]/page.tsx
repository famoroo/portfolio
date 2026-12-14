"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

import { kindLabels, statusOf } from "@/features/contract/data";
import { useContracts } from "@/features/contract/store";
import { KindBadge, LeftDays, PeriodBar, StatusBadge } from "@/features/contract/ui";
import { ymd } from "@/features/demo-kit/format";
import { Badge, btnGhost, btnPrimary, card, inputCls, useFlash } from "@/features/demo-kit/ui";

function Detail() {
    const { id } = useParams<{ id: string }>();
    const params = useSearchParams();
    const { contracts, renew, addRevision, cancel, attach } = useContracts();
    const c = contracts.find((x) => x.id === id);
    const [note, setNote] = useState("");
    const [flash, setFlash] = useFlash();
    const [shown, setShown] = useState(false);
    if (!shown && params.get("done")) { setShown(true); setFlash("契約を登録しました"); }

    if (!c) return <p className={card}>契約が見つかりません。<Link href="/demo/contract/list" className="font-bold text-brand">一覧へ</Link></p>;
    const st = statusOf(c);

    return (
        <div className="grid grid-cols-1 gap-5">
            {flash}
            <div>
                <Link href="/demo/contract/list" className="text-sm font-bold text-ink-soft hover:text-brand">← 契約一覧へ</Link>
                <div className="mt-2 flex flex-wrap items-center gap-2"><StatusBadge c={c} /><KindBadge c={c} /><span className="text-sm text-ink-soft">{c.no}</span></div>
                <h1 className="mt-2 text-2xl font-extrabold">{c.partner}</h1>
            </div>

            {(st === "soon" || st === "expired") && (
                <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4 ${st === "expired" ? "bg-rose-50 text-rose-700" : "bg-amber-50 text-amber-800"}`}>
                    <p className="text-sm font-bold">{st === "expired" ? "契約期間が終わっています。更新するか、解約の手続きをしてください。" : `契約の終了日（${ymd(c.end)}）が近づいています。`}</p>
                    <button type="button" className={btnPrimary} onClick={() => { renew(c.id, 12, note.trim() || undefined); setNote(""); setFlash("1年更新しました。終了日が延びています"); }}>1年更新する</button>
                </div>
            )}

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
                <div className="grid min-w-0 grid-cols-1 content-start gap-5">
                    <section className={card}>
                        <h2 className="mb-4 font-extrabold">契約内容</h2>
                        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                            <div><dt className="text-xs font-bold text-ink-soft">契約区分</dt><dd className="mt-1 font-bold">{kindLabels[c.kind]}</dd></div>
                            <div><dt className="text-xs font-bold text-ink-soft">単価</dt><dd className="mt-1 font-bold">{c.price}</dd></div>
                            <div><dt className="text-xs font-bold text-ink-soft">品目</dt><dd className="mt-1.5 flex flex-wrap gap-1.5">{c.items.map((v) => <Badge key={v} tone="navy">{v}</Badge>)}</dd></div>
                            <div><dt className="text-xs font-bold text-ink-soft">現場</dt><dd className="mt-1.5 flex flex-wrap gap-1.5">{c.sites.map((v) => <Badge key={v} tone="navy">{v}</Badge>)}</dd></div>
                            <div className="sm:col-span-2">
                                <dt className="flex justify-between text-xs font-bold text-ink-soft"><span>契約期間（自動更新{c.autoRenew ? "あり" : "なし"}）</span><LeftDays c={c} /></dt>
                                <dd className="mt-2"><PeriodBar c={c} /></dd>
                            </div>
                        </dl>
                    </section>

                    <section className={card}>
                        <h2 className="mb-3 font-extrabold">契約書・許可証</h2>
                        <ul className="grid gap-2">
                            {c.files.length ? c.files.map((f, i) => <li key={`${f}-${i}`} className="rounded-lg bg-paper px-3 py-2 text-sm">📄 {f}</li>) : <li className="text-sm text-ink-soft">まだ登録されていません。</li>}
                        </ul>
                        <label className={`${btnGhost} mt-3 cursor-pointer`}>
                            PDFを追加
                            <input type="file" multiple accept=".pdf" className="sr-only" onChange={(e) => { const n = Array.from(e.target.files ?? []).map((f) => f.name); if (n.length) { attach(c.id, n); setFlash("ファイルを追加しました"); } }} />
                        </label>
                    </section>
                </div>

                <aside className="grid min-w-0 grid-cols-1 content-start gap-5">
                    <section className={card}>
                        <h2 className="mb-3 font-extrabold">改訂履歴</h2>
                        <ol className="relative grid gap-4 border-l-2 border-navy/10 pl-4">
                            {[...c.revisions].reverse().map((r, i) => (
                                <li key={`${r.at}-${i}`} className="animate-pop-in relative">
                                    <span className={`absolute -left-[23px] top-1 h-3 w-3 rounded-full ring-4 ring-white ${i === 0 ? "bg-brand" : "bg-navy/25"}`} />
                                    <p className="text-xs text-ink-soft">{ymd(r.at)}</p>
                                    <p className="text-sm font-bold">{r.note}</p>
                                </li>
                            ))}
                        </ol>
                        {!c.canceled && (
                            <div className="mt-5 grid gap-2 border-t border-navy/10 pt-4">
                                <label htmlFor="note" className="text-xs font-bold text-ink-soft">改訂の内容</label>
                                <input id="note" value={note} onChange={(e) => setNote(e.target.value)} className={inputCls} placeholder="例：単価を改定（¥18,000→¥19,000）" />
                                <button type="button" className={btnGhost} disabled={!note.trim()} onClick={() => { addRevision(c.id, note.trim()); setNote(""); setFlash("改訂を記録しました"); }}>改訂を記録</button>
                                {st === "active" && <button type="button" className={btnGhost} onClick={() => { renew(c.id, 12); setFlash("1年更新しました"); }}>1年更新する</button>}
                                <button type="button" className="pt-1 text-xs font-bold text-ink-soft hover:text-rose-500" onClick={() => { if (window.confirm("この契約を解約済みにします。よろしいですか？")) { cancel(c.id); setFlash("解約済みにしました"); } }}>解約済みにする</button>
                            </div>
                        )}
                    </section>
                </aside>
            </div>
        </div>
    );
}

export default function ContractDetailPage() {
    return <Suspense><Detail /></Suspense>;
}
