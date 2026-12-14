"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

import { requestTypes, stepKindLabels, users } from "@/features/approval/master";
import { isMyTurn, useApproval } from "@/features/approval/store";
import type { HistoryAction } from "@/features/approval/types";
import { Avatar, RouteSteps, StatusBadge, TypeBadge } from "@/features/approval/ui";
import { dateTime, yen } from "@/features/approval/format";

const actionText: Record<HistoryAction, { label: string; tone: string }> = {
    submit: { label: "申請しました", tone: "text-navy" },
    approve: { label: "承認しました", tone: "text-brand" },
    return: { label: "差し戻しました", tone: "text-rose-500" },
    reject: { label: "却下しました", tone: "text-slate-500" },
    withdraw: { label: "取り下げました", tone: "text-slate-500" },
    resubmit: { label: "再申請しました", tone: "text-navy" },
    comment: { label: "コメントしました", tone: "text-ink-muted" },
};

const doneText: Record<string, string> = {
    submit: "申請しました。右上の名前から佐藤課長に切り替えると、承認を試せます。",
    resubmit: "再申請しました。承認ルートの最初から回り直します。",
    approve: "承認しました。",
    return: "差し戻しました。申請者の画面に「差し戻し」として表示されます。",
    reject: "却下しました。",
    withdraw: "取り下げました。",
    comment: "コメントを追加しました。",
};

function Detail() {
    const { id } = useParams<{ id: string }>();
    const params = useSearchParams();
    const store = useApproval();
    const { requests, currentUserId, switchUser } = store;
    const r = requests.find((x) => x.id === id);
    const [comment, setComment] = useState("");
    const [flash, setFlash] = useState(params.get("done") ?? "");
    const [error, setError] = useState("");

    if (!r) {
        return (
            <div className="rounded-2xl bg-white p-8 text-center">
                <p className="font-bold">申請が見つかりません。</p>
                <Link href="/demo/approval/requests" className="mt-3 inline-block text-sm font-bold text-brand">申請一覧へ</Link>
            </div>
        );
    }

    const mine = r.applicantId === currentUserId;
    const myTurn = isMyTurn(r, currentUserId);
    const current = r.steps.find((s) => s.status === "current");

    const act = (kind: "approve" | "return" | "reject" | "withdraw" | "comment") => {
        setError("");
        const c = comment.trim();
        if ((kind === "return" || kind === "reject" || kind === "comment") && !c) {
            setError(kind === "comment" ? "コメントを入力してください。" : "差し戻し・却下のときは、理由をコメントに書いてください。");
            return;
        }
        if (kind === "approve") store.approve(r.id, c || undefined);
        if (kind === "return") store.sendBack(r.id, c);
        if (kind === "reject") store.reject(r.id, c);
        if (kind === "withdraw") store.withdraw(r.id);
        if (kind === "comment") store.addComment(r.id, c);
        setComment("");
        setFlash(kind);
    };

    return (
        <div className="grid grid-cols-1 gap-5">
            <div>
                <Link href="/demo/approval/requests" className="text-sm font-bold text-ink-soft hover:text-brand">← 申請一覧へ</Link>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                    <StatusBadge status={r.status} />
                    <TypeBadge type={r.type} />
                    <span className="text-sm text-ink-soft">{r.no}</span>
                </div>
                <h1 className="mt-2 text-2xl font-extrabold">{r.title}</h1>
            </div>

            {flash && doneText[flash] && (
                <div className="animate-pop-in flex items-start justify-between gap-4 rounded-xl bg-brand px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/20" role="status">
                    <span>✓ {doneText[flash]}</span>
                    <button type="button" onClick={() => setFlash("")} className="opacity-80 hover:opacity-100" aria-label="閉じる">×</button>
                </div>
            )}

            {/* 承認ルート */}
            <section className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(30,50,80,.06)]">
                <h2 className="mb-4 font-extrabold">承認ルート</h2>
                <RouteSteps steps={r.steps} applicantId={r.applicantId} createdAt={r.createdAt} />
            </section>

            <div className="grid gap-5 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px]">
                <div className="grid min-w-0 grid-cols-1 content-start gap-5">
                    {/* 申請内容 */}
                    <section className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(30,50,80,.06)]">
                        <h2 className="mb-4 font-extrabold">申請内容</h2>
                        <dl className="grid gap-4 text-sm sm:grid-cols-2">
                            <div><dt className="text-xs font-bold text-ink-soft">申請者</dt><dd className="mt-1 flex items-center gap-2 font-bold"><Avatar id={r.applicantId} size={22} />{users[r.applicantId].name}（{users[r.applicantId].dept}）</dd></div>
                            <div><dt className="text-xs font-bold text-ink-soft">申請日時</dt><dd className="mt-1 font-bold">{dateTime(r.createdAt)}</dd></div>
                            <div><dt className="text-xs font-bold text-ink-soft">種類</dt><dd className="mt-1 font-bold">{requestTypes[r.type].label}</dd></div>
                            <div><dt className="text-xs font-bold text-ink-soft">金額（税込）</dt><dd className="mt-1 text-lg font-extrabold">{yen(r.amount)}</dd></div>
                            <div className="sm:col-span-2"><dt className="text-xs font-bold text-ink-soft">理由・内容</dt><dd className="mt-1 whitespace-pre-wrap leading-relaxed">{r.reason}</dd></div>
                            <div className="sm:col-span-2">
                                <dt className="text-xs font-bold text-ink-soft">添付ファイル</dt>
                                <dd className="mt-1.5 flex flex-wrap gap-2">
                                    {r.attachments.length ? r.attachments.map((f) => (
                                        <span key={f} className="rounded-lg bg-paper px-3 py-1.5">📎 {f}</span>
                                    )) : <span className="text-ink-soft">なし</span>}
                                </dd>
                            </div>
                        </dl>
                    </section>

                    {/* 履歴 */}
                    <section className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(30,50,80,.06)]">
                        <h2 className="mb-4 font-extrabold">やり取りの履歴</h2>
                        <ol className="grid gap-4">
                            {[...r.history].reverse().map((h, i) => (
                                <li key={`${h.at}-${i}`} className="animate-pop-in flex gap-3">
                                    <Avatar id={h.userId} size={34} />
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm">
                                            <b>{users[h.userId].name}</b>
                                            <span className="ml-1.5 text-xs text-ink-soft">{users[h.userId].title}</span>
                                            <span className={`ml-2 font-bold ${actionText[h.action].tone}`}>{actionText[h.action].label}</span>
                                        </p>
                                        <p className="text-xs text-ink-soft">{dateTime(h.at)}</p>
                                        {h.comment && <p className="mt-1.5 rounded-xl rounded-tl-none bg-paper px-4 py-2.5 text-sm leading-relaxed">{h.comment}</p>}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </section>
                </div>

                {/* 操作 */}
                <aside className="grid content-start gap-4 lg:sticky lg:top-24">
                    <section className={`rounded-2xl p-5 ${myTurn ? "border-2 border-amber-300 bg-amber-50" : "bg-white shadow-[0_10px_30px_rgba(30,50,80,.06)]"}`}>
                        {myTurn && current && (
                            <p className="mb-3 font-extrabold text-amber-700">あなたの{stepKindLabels[current.kind]}待ちです</p>
                        )}
                        {!myTurn && r.status === "in_progress" && current && (
                            <div className="mb-3 text-sm leading-relaxed text-ink-muted">
                                <p>今は <b className="text-navy">{users[current.approverId].name}</b>（{users[current.approverId].title}）の確認待ちです。</p>
                                <button
                                    type="button"
                                    onClick={() => { switchUser(current.approverId); setFlash(""); }}
                                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border-2 border-brand bg-white px-4 py-2.5 text-sm font-bold text-brand transition hover:bg-brand hover:text-white"
                                    >
                                    <Avatar id={current.approverId} size={22} />
                                    {users[current.approverId].name.split(" ")[0]}さんに切り替えて試す
                                </button>
                            </div>
                        )}
                        {r.status === "returned" && !mine && (
                            <p className="mb-3 text-sm text-ink-muted">申請者（{users[r.applicantId].name}）が内容を直して、再申請するのを待っています。</p>
                        )}

                        <label htmlFor="comment" className="mb-1.5 block text-xs font-bold text-ink-soft">コメント</label>
                        <textarea
                            id="comment"
                            rows={3}
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder={myTurn ? "承認のときは任意、差し戻し・却下のときは必須です" : "質問や補足を書けます"}
                            className="w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                            />
                        {error && <p className="mt-2 text-xs font-bold text-rose-600">{error}</p>}

                        <div className="mt-3 grid gap-2">
                            {myTurn && (
                                <>
                                    <button type="button" onClick={() => act("approve")} className="rounded-full bg-brand py-3 font-bold text-white shadow-md shadow-brand/25 transition hover:bg-brand-dark">
                                        {current?.kind === "decide" ? "決裁する" : "承認する"}
                                    </button>
                                    <div className="grid grid-cols-2 gap-2">
                                        <button type="button" onClick={() => act("return")} className="rounded-full border-2 border-rose-300 bg-white py-2.5 text-sm font-bold text-rose-600 transition hover:bg-rose-50">差し戻す</button>
                                        <button type="button" onClick={() => act("reject")} className="rounded-full border-2 border-slate-300 bg-white py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50">却下する</button>
                                    </div>
                                </>
                            )}
                            {mine && (r.status === "returned" || r.status === "withdrawn") && (
                                <Link href={`/demo/approval/requests/new?from=${r.id}`} className="rounded-full bg-brand py-3 text-center font-bold text-white transition hover:bg-brand-dark">
                                    内容を直して再申請する
                                </Link>
                            )}
                            {!myTurn && (
                                <button type="button" onClick={() => act("comment")} className="rounded-full border border-navy/15 bg-white py-2.5 text-sm font-bold text-navy transition hover:border-brand hover:text-brand">
                                    コメントを送る
                                </button>
                            )}
                            {mine && r.status === "in_progress" && (
                                <button type="button" onClick={() => act("withdraw")} className="py-1 text-xs font-bold text-ink-soft hover:text-rose-500">
                                    この申請を取り下げる
                                </button>
                            )}
                        </div>
                    </section>
                </aside>
            </div>
        </div>
    );
}

export default function RequestDetailPage() {
    return (
        <Suspense>
            <Detail />
        </Suspense>
    );
}
