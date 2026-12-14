"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Avatar } from "@/features/demo-kit/DemoShell";
import { daysFromToday, mdhm, yen, ymd } from "@/features/demo-kit/format";
import { Badge, btnGhost, btnPrimary, card, inputCls, labelCls, useFlash } from "@/features/demo-kit/ui";
import { people, personOf, stageLabel, stages, type UserId } from "@/features/inquiry/data";
import { useInquiry } from "@/features/inquiry/store";

function Stepper({ stage }: { stage: string }) {
    const idx = stages.findIndex((s) => s.id === stage);
    return (
        <ol className="flex items-start">
            {stages.map((s, i) => {
                const done = stage === "done" || (stage !== "lost" && i < idx);
                const now = i === idx && !done;
                return (
                    <li key={s.id} className="flex flex-1 flex-col items-center gap-1.5 text-center">
                        <div className="flex w-full items-center">
                            <span className={`h-0.5 flex-1 ${i === 0 ? "opacity-0" : done || now ? "bg-brand" : "bg-navy/10"}`} />
                            <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full text-xs font-bold ${done ? "bg-brand text-white" : now ? "bg-amber-400 text-white ring-4 ring-amber-100" : "bg-navy/5 text-ink-soft"}`}>
                                {done ? "✓" : i + 1}
                            </span>
                            <span className={`h-0.5 flex-1 ${i === stages.length - 1 ? "opacity-0" : done ? "bg-brand" : "bg-navy/10"}`} />
                        </div>
                        <span className={`text-xs font-bold ${now || done ? "text-navy" : "text-ink-soft"}`}>{s.label}</span>
                    </li>
                );
            })}
        </ol>
    );
}

export default function CaseDetail() {
    const { id } = useParams<{ id: string }>();
    const { cases, me, switchUser, advance, note, markRead } = useInquiry();
    const c = cases.find((x) => x.id === id);
    const [flash, setFlash] = useFlash();
    const [sales, setSales] = useState<UserId>("kobayashi");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState(daysFromToday(7));
    const [memo, setMemo] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (c?.unread && c.assignee === me) markRead(c.id);
    }, [c, me, markRead]);

    if (!c) return <p className={card}>案件が見つかりません。<Link href="/demo/inquiry" className="font-bold text-brand">ボードへ</Link></p>;

    const owner = personOf(c.assignee);
    const myTurn = c.assignee === me && c.stage !== "done" && c.stage !== "lost";
    const go = (...args: Parameters<typeof advance>) => { advance(...args); setMemo(""); setError(""); };

    return (
        <div className="grid grid-cols-1 gap-5">
            {flash}
            <div>
                <Link href="/demo/inquiry" className="text-sm font-bold text-ink-soft hover:text-brand">← 案件ボードへ</Link>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge tone={c.stage === "done" ? "green" : c.stage === "lost" ? "gray" : "amber"}>{stageLabel(c.stage)}</Badge>
                    <Badge tone="navy">{c.category}</Badge>
                    <span className="text-sm text-ink-soft">{c.no}</span>
                </div>
                <h1 className="mt-2 text-2xl font-extrabold">{c.customer}</h1>
            </div>

            <section className={card}><Stepper stage={c.stage} /></section>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
                <div className="grid min-w-0 grid-cols-1 content-start gap-5">
                    <section className={card}>
                        <h2 className="mb-4 font-extrabold">案件の内容</h2>
                        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                            <div><dt className="text-xs font-bold text-ink-soft">ご担当者</dt><dd className="mt-1 font-bold">{c.contact}</dd></div>
                            <div><dt className="text-xs font-bold text-ink-soft">受付日時</dt><dd className="mt-1 font-bold">{mdhm(c.createdAt)}</dd></div>
                            <div><dt className="text-xs font-bold text-ink-soft">見積金額</dt><dd className="mt-1 text-lg font-extrabold">{c.amount ? yen(c.amount) : "—"}</dd></div>
                            <div><dt className="text-xs font-bold text-ink-soft">作業予定日</dt><dd className="mt-1 font-bold">{c.scheduled ? ymd(c.scheduled) : "—"}</dd></div>
                            <div className="sm:col-span-2"><dt className="text-xs font-bold text-ink-soft">お問い合わせ内容</dt><dd className="mt-1 whitespace-pre-wrap leading-relaxed">{c.content}</dd></div>
                        </dl>
                    </section>
                    <section className={card}>
                        <h2 className="mb-4 font-extrabold">対応の記録</h2>
                        <ol className="grid gap-4">
                            {[...c.logs].reverse().map((l, i) => {
                                const p = personOf(l.by);
                                return (
                                    <li key={`${l.at}-${i}`} className="animate-pop-in flex gap-3">
                                        <Avatar name={p.name} color={p.color} size={32} />
                                        <div className="min-w-0">
                                            <p className="text-sm"><b>{p.name}</b><span className="ml-1.5 text-xs text-ink-soft">{p.sub}・{mdhm(l.at)}</span></p>
                                            <p className="mt-1 rounded-xl rounded-tl-none bg-paper px-3.5 py-2 text-sm">{l.text}</p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    </section>
                </div>

                <aside className="grid min-w-0 grid-cols-1 content-start gap-4">
                    <section className={`rounded-2xl p-5 ${myTurn ? "border-2 border-amber-300 bg-amber-50" : "bg-white shadow-[0_10px_30px_rgba(30,50,80,.06)]"}`}>
                        {c.stage === "done" && <p className="font-extrabold text-brand">✓ 完了した案件です</p>}
                        {c.stage === "lost" && <p className="font-extrabold text-ink-muted">失注した案件です</p>}
                        {!myTurn && c.stage !== "done" && c.stage !== "lost" && (
                            <div className="text-sm text-ink-muted">
                                <p>今は <b className="text-navy">{owner.name}</b>（{owner.sub}）の対応待ちです。</p>
                                <button type="button" onClick={() => switchUser(owner.id)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border-2 border-brand bg-white px-4 py-2.5 font-bold text-brand transition hover:bg-brand hover:text-white">
                                    <Avatar name={owner.name} color={owner.color} size={22} />{owner.name.split(" ")[0]}さんに切り替えて試す
                                </button>
                            </div>
                        )}

                        {myTurn && c.stage === "received" && (
                            <div className="grid gap-3">
                                <p className="font-extrabold text-amber-700">営業部へ引き継ぎます</p>
                                <div>
                                    <p className={labelCls}>営業担当</p>
                                    <div className="grid grid-cols-2 gap-2">
                                        {people.filter((p) => p.role === "sales").map((p) => (
                                            <label key={p.id} className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 bg-white px-3 py-2 text-sm font-bold ${sales === p.id ? "border-brand" : "border-navy/10"}`}>
                                                <input type="radio" name="sales" checked={sales === p.id} onChange={() => setSales(p.id)} className="sr-only" />
                                                <Avatar name={p.name} color={p.color} size={22} />{p.name}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <button type="button" className={btnPrimary} onClick={() => { go(c.id, "sales", { assignee: sales }, `営業部（${personOf(sales).name}）へ引き継ぎ`); setFlash(`${personOf(sales).name}さんにお知らせしました`); }}>引き継ぐ</button>
                            </div>
                        )}

                        {myTurn && c.stage === "sales" && (
                            <div className="grid gap-3">
                                <p className="font-extrabold text-amber-700">見積・契約の結果を入力します</p>
                                <div><label htmlFor="amount" className={labelCls}>見積金額（税込）</label><input id="amount" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} className={inputCls} placeholder="例：380000" /></div>
                                <button type="button" className={btnPrimary} onClick={() => {
                                    const n = Number(amount.replace(/[^\d]/g, ""));
                                    if (!n) return setError("見積金額を入力してください。");
                                    go(c.id, "contracted", { amount: n }, `契約（見積 ${yen(n)}）`); setFlash("契約に進めました");
                                }}>契約になった</button>
                                <input value={memo} onChange={(e) => setMemo(e.target.value)} className={inputCls} placeholder="失注の理由（失注のときだけ）" aria-label="失注の理由" />
                                <button type="button" className={btnGhost} onClick={() => {
                                    if (!memo.trim()) return setError("失注の理由を入力してください。");
                                    go(c.id, "lost", {}, `失注：${memo.trim()}`); setFlash("失注として記録しました");
                                }}>失注にする</button>
                            </div>
                        )}

                        {myTurn && c.stage === "contracted" && (
                            <div className="grid gap-3">
                                <p className="font-extrabold text-amber-700">業務部へ段取りを依頼します</p>
                                <div><label htmlFor="date" className={labelCls}>作業予定日</label><input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} /></div>
                                <button type="button" className={btnPrimary} onClick={() => { go(c.id, "arranged", { scheduled: date, assignee: "matsumoto" }, `業務部へ段取りを依頼（作業予定日 ${ymd(date)}）`); setFlash("松本さんにお知らせしました"); }}>業務部へ依頼</button>
                            </div>
                        )}

                        {myTurn && c.stage === "arranged" && (
                            <div className="grid gap-3">
                                <p className="font-extrabold text-amber-700">作業が終わったら完了にします</p>
                                <input value={memo} onChange={(e) => setMemo(e.target.value)} className={inputCls} placeholder="例：マニフェストを返送済み" aria-label="完了メモ" />
                                <button type="button" className={btnPrimary} onClick={() => { go(c.id, "done", {}, memo.trim() ? `作業完了。${memo.trim()}` : "作業完了"); setFlash("完了にしました"); }}>完了にする</button>
                            </div>
                        )}
                        {error && <p className="mt-2 text-xs font-bold text-rose-600">{error}</p>}
                    </section>

                    <section className={card}>
                        <label htmlFor="note" className="mb-1.5 block text-xs font-bold text-ink-soft">メモを残す（誰でも）</label>
                        <textarea id="note" rows={2} className={inputCls} placeholder="例：お客様から日程変更の連絡あり" onKeyDown={(e) => {
                            const v = e.currentTarget.value.trim();
                            if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && v) { note(c.id, v); e.currentTarget.value = ""; }
                        }} />
                        <button type="button" className={`${btnGhost} mt-2 w-full`} onClick={(e) => {
                            const t = (e.currentTarget.previousElementSibling as HTMLTextAreaElement);
                            if (t.value.trim()) { note(c.id, t.value.trim()); t.value = ""; setFlash("メモを残しました"); }
                        }}>メモを残す</button>
                    </section>
                </aside>
            </div>
        </div>
    );
}
