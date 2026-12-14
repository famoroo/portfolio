"use client";

import { useMemo, useState } from "react";

import RequestRow from "@/features/approval/RequestRow";
import { requestTypes, statusLabels } from "@/features/approval/master";
import { useApproval } from "@/features/approval/store";
import type { RequestStatus, RequestType } from "@/features/approval/types";

export default function RequestList() {
    const { requests, currentUserId } = useApproval();
    const [q, setQ] = useState("");
    const [status, setStatus] = useState<RequestStatus | "all">("all");
    const [type, setType] = useState<RequestType | "all">("all");
    const [onlyMine, setOnlyMine] = useState(false);

    const list = useMemo(() => requests
        .filter((r) => status === "all" || r.status === status)
        .filter((r) => type === "all" || r.type === type)
        .filter((r) => !onlyMine || r.applicantId === currentUserId)
        .filter((r) => !q || `${r.title}${r.no}${r.reason}`.includes(q))
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)), [requests, status, type, onlyMine, q, currentUserId]);

    const select = "rounded-xl border border-navy/15 bg-white px-3 py-2 text-sm font-bold text-navy";

    return (
        <div className="grid grid-cols-1 gap-5">
            <h1 className="text-2xl font-extrabold">申請一覧</h1>
            <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_6px_20px_rgba(30,50,80,.05)]">
                <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="件名・番号で検索"
                    className="min-w-48 flex-1 rounded-xl border border-navy/15 px-3.5 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                    />
                <select value={status} onChange={(e) => setStatus(e.target.value as RequestStatus | "all")} className={select} aria-label="状態">
                    <option value="all">すべての状態</option>
                    {Object.entries(statusLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
                <select value={type} onChange={(e) => setType(e.target.value as RequestType | "all")} className={select} aria-label="種類">
                    <option value="all">すべての種類</option>
                    {Object.entries(requestTypes).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
                <label className="flex items-center gap-2 text-sm font-bold text-navy">
                    <input type="checkbox" checked={onlyMine} onChange={(e) => setOnlyMine(e.target.checked)} className="h-4 w-4 accent-brand" />
                    自分の申請だけ
                </label>
            </div>
            <p className="text-sm text-ink-soft">{list.length}件</p>
            <div className="grid grid-cols-1 gap-3">
                {list.map((r) => <RequestRow key={r.id} r={r} />)}
                {list.length === 0 && <p className="rounded-2xl bg-white p-8 text-center text-sm text-ink-muted">条件に合う申請はありません。</p>}
            </div>
        </div>
    );
}
