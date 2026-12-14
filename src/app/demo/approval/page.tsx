"use client";

import Link from "next/link";

import RequestRow from "@/features/approval/RequestRow";
import { users } from "@/features/approval/master";
import { isMyTurn, useApproval } from "@/features/approval/store";

export default function ApprovalHome() {
    const { requests, currentUserId } = useApproval();
    const me = users[currentUserId];
    const myTurn = requests.filter((r) => isMyTurn(r, currentUserId));
    const mine = requests.filter((r) => r.applicantId === currentUserId);
    const returned = mine.filter((r) => r.status === "returned");
    const decided = requests.filter((r) => r.status === "approved").length;

    const tiles = [
        { label: "あなたの確認待ち", value: myTurn.length, tone: "text-amber-500" },
        { label: "自分の申請（進行中）", value: mine.filter((r) => r.status === "in_progress").length, tone: "text-navy" },
        { label: "差し戻された申請", value: returned.length, tone: "text-rose-500" },
        { label: "決裁済み（全体）", value: decided, tone: "text-brand" },
    ];

    return (
        <div className="grid grid-cols-1 gap-6">
            <section className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(30,50,80,.06)]">
                <p className="text-sm text-ink-soft">{me.dept} {me.title}</p>
                <h1 className="mt-1 text-2xl font-extrabold">{me.name} さん、おつかれさまです</h1>
                <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {tiles.map((t) => (
                        <div key={t.label} className="rounded-xl bg-paper p-4">
                            <p className="text-xs font-bold text-ink-muted">{t.label}</p>
                            <p className={`mt-1 text-3xl font-extrabold tabular-nums ${t.tone}`}>{t.value}<span className="ml-1 text-sm text-ink-soft">件</span></p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 試し方 */}
            <section className="rounded-2xl border-2 border-brand/30 bg-brand-light/50 p-6">
                <h2 className="font-extrabold text-brand-dark">デモの試し方</h2>
                <ol className="mt-3 grid gap-2 text-sm leading-relaxed text-navy md:grid-cols-3">
                    <li className="rounded-xl bg-white p-4"><b className="text-brand">1.</b> 山田さん（申請者）のまま「新規申請」から申請を出す</li>
                    <li className="rounded-xl bg-white p-4"><b className="text-brand">2.</b> 右上の名前から、佐藤課長 → 鈴木部長…と立場を切り替えて承認する</li>
                    <li className="rounded-xl bg-white p-4"><b className="text-brand">3.</b> 差し戻しやコメントも試して、山田さんに戻って確認する</li>
                </ol>
            </section>

            <section>
                <div className="mb-3 flex items-end justify-between">
                    <h2 className="text-lg font-extrabold">あなたの確認待ち</h2>
                    <Link href="/demo/approval/requests" className="text-sm font-bold text-brand hover:underline">すべての申請 →</Link>
                </div>
                {myTurn.length ? (
                    <div className="grid grid-cols-1 gap-3">{myTurn.map((r) => <RequestRow key={r.id} r={r} highlight />)}</div>
                ) : (
                    <p className="rounded-2xl border border-dashed border-navy/15 bg-white/60 p-6 text-center text-sm text-ink-muted">
                        今、{me.name.split(" ")[0]}さんが確認する申請はありません。右上の名前から、ほかの人に切り替えてみてください。
                    </p>
                )}
            </section>

            {returned.length > 0 && (
                <section>
                    <h2 className="mb-3 text-lg font-extrabold">差し戻された申請</h2>
                    <div className="grid grid-cols-1 gap-3">{returned.map((r) => <RequestRow key={r.id} r={r} />)}</div>
                </section>
            )}

            <section>
                <div className="mb-3 flex items-end justify-between">
                    <h2 className="text-lg font-extrabold">自分の申請</h2>
                    <Link href="/demo/approval/requests/new" className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark">＋ 新規申請</Link>
                </div>
                {mine.length ? (
                    <div className="grid grid-cols-1 gap-3">{mine.slice(0, 5).map((r) => <RequestRow key={r.id} r={r} />)}</div>
                ) : (
                    <p className="rounded-2xl border border-dashed border-navy/15 bg-white/60 p-6 text-center text-sm text-ink-muted">まだ申請はありません。</p>
                )}
            </section>
        </div>
    );
}
