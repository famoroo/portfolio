"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

import { daysLeft, ymd } from "@/features/demo-kit/format";
import { Badge, btnGhost, card, inputCls, useFlash } from "@/features/demo-kit/ui";
import { docStatus, docTypes, progress, type Doc } from "@/features/onboarding/data";
import { useOnboarding } from "@/features/onboarding/store";
import { Locked, Progress, useViewer, useVisibleHires } from "@/features/onboarding/ui";

const small = "rounded-full px-3.5 py-1.5 text-xs font-bold transition";

function DocRow({ hireId, doc }: { hireId: string; doc: Doc }) {
    const { setDoc } = useOnboarding();
    const v = useViewer();
    const t = docTypes.find((x) => x.id === doc.type)!;
    const s = docStatus[doc.status];
    const [asking, setAsking] = useState(false);
    const [reason, setReason] = useState("");
    const [flash, setFlash] = useFlash();

    return (
        <li className="grid grid-cols-1 gap-2 py-3.5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            {flash}
            <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 font-bold">
                    {t.name}
                    {t.sensitive && <span className="text-[11px] font-bold text-ink-soft">個人情報</span>}
                    <Badge tone={s.tone}>{s.label}</Badge>
                </p>
                {doc.value && <p className="mt-1 text-sm">{v.hr ? <span className="rounded-md bg-paper px-2 py-0.5 font-mono text-navy">{doc.value}</span> : <Locked />}</p>}
                {doc.status === "redo" && doc.note && <p className="mt-1 text-xs font-bold text-rose-600">再提出の理由：{doc.note}</p>}
                {asking && (
                    <div className="mt-2 flex flex-wrap gap-2">
                        <input value={reason} onChange={(e) => setReason(e.target.value)} className={`${inputCls} max-w-sm`} placeholder="例：押印が漏れています" aria-label="再提出の理由" autoFocus />
                        <button type="button" disabled={!reason.trim()} className={`${small} bg-rose-500 text-white disabled:opacity-40`} onClick={() => { setDoc(hireId, t.id, "redo", reason.trim()); setAsking(false); setReason(""); setFlash("再提出を依頼しました"); }}>依頼する</button>
                        <button type="button" className={`${small} text-ink-soft`} onClick={() => setAsking(false)}>やめる</button>
                    </div>
                )}
            </div>
            {v.hr && !asking && (
                <div className="flex flex-wrap gap-2 md:justify-end">
                    {(doc.status === "none" || doc.status === "redo") && (
                        <button type="button" className={`${small} border border-navy/15 bg-white text-navy hover:border-brand hover:text-brand`} onClick={() => { setDoc(hireId, t.id, "submitted"); setFlash("受け取りました。内容を確認してください"); }}>受け取った</button>
                    )}
                    {doc.status === "submitted" && (
                        <>
                            <button type="button" className={`${small} bg-brand text-white hover:bg-brand-dark`} onClick={() => { setDoc(hireId, t.id, "ok"); setFlash(`${t.name}を確認済みにしました`); }}>確認OK</button>
                            <button type="button" className={`${small} border border-rose-300 bg-white text-rose-600 hover:bg-rose-50`} onClick={() => setAsking(true)}>再提出を依頼</button>
                        </>
                    )}
                    {doc.status === "ok" && <button type="button" className={`${small} text-ink-soft hover:text-navy`} onClick={() => setDoc(hireId, t.id, "submitted")}>確認を取り消す</button>}
                </div>
            )}
        </li>
    );
}

export default function HireDetail() {
    const { id } = useParams<{ id: string }>();
    const v = useViewer();
    const h = useVisibleHires().find((x) => x.id === id);

    if (!h) {
        return (
            <div className={card}>
                <p className="font-bold">この入社予定者は表示できません。</p>
                <p className="mt-1 text-sm text-ink-muted">{v.hr ? "見つかりませんでした。" : `${v.name}さんは${v.dept}の人だけ見られます。`}</p>
                <Link href="/demo/onboarding" className="mt-3 inline-block text-sm font-bold text-brand">一覧へ</Link>
            </div>
        );
    }
    const left = daysLeft(h.joinDate);

    return (
        <div className="grid grid-cols-1 gap-5">
            <div>
                <Link href="/demo/onboarding" className="text-sm font-bold text-ink-soft hover:text-brand">← 入社予定者へ</Link>
                <p className="mt-2 text-xs text-ink-soft">{h.kana}</p>
                <h1 className="text-2xl font-extrabold">{h.name}</h1>
                <p className="mt-1 text-sm text-ink-muted">{h.dept}・{h.position}・入社日 {ymd(h.joinDate)}（{left < 0 ? "入社済み" : `あと${left}日`}）</p>
            </div>
            {!v.hr && (
                <p className="rounded-xl bg-sky-50 px-4 py-3 text-sm text-sky-800">
                    <b>{v.name}さん（{v.dept} 部長）として表示中：</b>提出状況は見られますが、口座・年金番号などの中身は見られません。書類の確認は人事部が行います。
                </p>
            )}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
                <section className={`${card} min-w-0`}>
                    <div className="mb-2 flex items-center justify-between gap-4">
                        <h2 className="font-extrabold">書類チェックリスト</h2>
                        <div className="w-40"><Progress value={progress(h)} /></div>
                    </div>
                    <ul className="divide-y divide-navy/5">
                        {h.docs.map((d) => <DocRow key={d.type} hireId={h.id} doc={d} />)}
                    </ul>
                </section>
                <aside className={`${card} min-w-0 self-start`}>
                    <h2 className="mb-3 font-extrabold">提出の履歴</h2>
                    <ol className="grid gap-3 text-sm">
                        {[...h.logs].reverse().map((l, i) => (
                            <li key={`${l.at}-${i}`} className="animate-pop-in">
                                <p className="text-xs text-ink-soft">{ymd(l.at)}</p>
                                <p>{v.hr || !/口座|年金|扶養|健康/.test(l.text) ? l.text : l.text.replace(/（.*）/, "")}</p>
                            </li>
                        ))}
                    </ol>
                    <Link href="/demo/onboarding/pending" className={`${btnGhost} mt-4 w-full`}>未提出の書類一覧へ</Link>
                </aside>
            </div>
        </div>
    );
}
