"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

import { ROUTE_RULES, buildRoute, requestTypes } from "@/features/approval/master";
import { useApproval } from "@/features/approval/store";
import type { RequestType, Step } from "@/features/approval/types";
import { RouteSteps } from "@/features/approval/ui";
import { yen } from "@/features/approval/format";

const label = "mb-1.5 block text-sm font-bold text-navy";
const input = "w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

function RequestForm() {
    const router = useRouter();
    const params = useSearchParams();
    const { requests, currentUserId, create, resubmit } = useApproval();

    // 差し戻された申請を直して出し直すとき
    const from = requests.find((r) => r.id === params.get("from"));
    const editable = from && from.applicantId === currentUserId && (from.status === "returned" || from.status === "withdrawn");

    const [type, setType] = useState<RequestType>(editable ? from.type : "purchase");
    const [title, setTitle] = useState(editable ? from.title : "");
    const [amount, setAmount] = useState(editable ? String(from.amount) : "");
    const [reason, setReason] = useState(editable ? from.reason : "");
    const [files, setFiles] = useState<string[]>(editable ? from.attachments : []);
    const [note, setNote] = useState("");
    const [error, setError] = useState("");

    const amountNum = Number(amount.replace(/[^\d]/g, "")) || 0;
    const preview: Step[] = buildRoute(type, amountNum).map((r) => ({ ...r, status: "waiting" }));

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !reason.trim() || amountNum <= 0) {
            setError("件名・金額・理由を入力してください。");
            return;
        }
        const data = { type, title: title.trim(), amount: amountNum, reason: reason.trim(), attachments: files };
        if (editable) {
            resubmit(from.id, data, note.trim() || undefined);
            router.push(`/demo/approval/requests/${from.id}?done=resubmit`);
        } else {
            const id = create(data);
            router.push(`/demo/approval/requests/${id}?done=submit`);
        }
    };

    return (
        <form onSubmit={submit} className="grid grid-cols-1 gap-5">
            <div>
                <Link href="/demo/approval" className="text-sm font-bold text-ink-soft hover:text-brand">← ホームへ</Link>
                <h1 className="mt-2 text-2xl font-extrabold">{editable ? "内容を直して再申請" : "新規申請"}</h1>
            </div>

            <section className="grid gap-5 rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(30,50,80,.06)]">
                <fieldset>
                    <legend className={label}>申請の種類</legend>
                    <div className="grid gap-3 sm:grid-cols-3">
                        {(Object.keys(requestTypes) as RequestType[]).map((t) => (
                            <label key={t} className={`cursor-pointer rounded-xl border-2 p-4 transition ${type === t ? "border-brand bg-brand-light/50" : "border-navy/10 hover:border-navy/25"}`}>
                                <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
                                <span className="block font-bold text-navy">{requestTypes[t].label}</span>
                                <span className="mt-1 block text-xs leading-relaxed text-ink-muted">{requestTypes[t].desc}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <div>
                    <label htmlFor="title" className={label}>件名</label>
                    <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className={input} placeholder="例：営業用ノートPCの購入" />
                </div>

                <div>
                    <label htmlFor="amount" className={label}>金額（税込）</label>
                    <div className="flex items-center gap-3">
                        <input id="amount" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} className={`${input} max-w-60`} placeholder="例：150000" />
                        {amountNum > 0 && <span className="text-sm font-bold text-ink-muted">{yen(amountNum)}</span>}
                    </div>
                </div>

                <div>
                    <label htmlFor="reason" className={label}>理由・内容</label>
                    <textarea id="reason" rows={4} value={reason} onChange={(e) => setReason(e.target.value)} className={input} placeholder="なぜ必要か、どんな効果があるかを書きます" />
                </div>

                <div>
                    <label htmlFor="files" className={label}>添付ファイル（見積書など）</label>
                    <input
                        id="files"
                        type="file"
                        multiple
                        onChange={(e) => setFiles([...files, ...Array.from(e.target.files ?? []).map((f) => f.name)])}
                        className="block w-full text-sm text-ink-muted file:mr-3 file:rounded-lg file:border-0 file:bg-navy/5 file:px-3 file:py-2 file:font-bold file:text-navy"
                        />
                    <p className="mt-1 text-xs text-ink-soft">デモのため、ファイルの中身は送信・保存されません（ファイル名だけを表示します）。</p>
                    {files.length > 0 && (
                        <ul className="mt-2 flex flex-wrap gap-2">
                            {files.map((f, i) => (
                                <li key={`${f}-${i}`} className="flex items-center gap-2 rounded-lg bg-paper px-3 py-1.5 text-sm">
                                    📎 {f}
                                    <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} className="text-ink-soft hover:text-rose-500" aria-label={`${f}を外す`}>×</button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {editable && (
                    <div>
                        <label htmlFor="note" className={label}>再申請のコメント（任意）</label>
                        <input id="note" value={note} onChange={(e) => setNote(e.target.value)} className={input} placeholder="例：比較表を追加しました" />
                    </div>
                )}
            </section>

            <section className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(30,50,80,.06)]">
                <h2 className="font-extrabold">承認ルート（自動で決まります）</h2>
                <div className="mt-4">
                    <RouteSteps steps={preview} applicantId={currentUserId} createdAt={new Date().toISOString()} />
                </div>
                <ul className="mt-4 grid gap-1 text-xs text-ink-soft">
                    {ROUTE_RULES.map((r) => <li key={r}>・{r}</li>)}
                </ul>
            </section>

            {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600">{error}</p>}

            <div className="flex justify-end gap-3">
                <Link href="/demo/approval" className="rounded-full border border-navy/15 bg-white px-6 py-3 font-bold text-navy">キャンセル</Link>
                <button type="submit" className="rounded-full bg-brand px-8 py-3 font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark">
                    {editable ? "再申請する" : "申請する"}
                </button>
            </div>
        </form>
    );
}

export default function NewRequestPage() {
    return (
        <Suspense>
            <RequestForm />
        </Suspense>
    );
}
