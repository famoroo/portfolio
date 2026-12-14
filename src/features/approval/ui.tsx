import { requestTypes, statusLabels, stepKindLabels, users } from "./master";
import type { RequestStatus, RequestType, Step, UserId } from "./types";
import { dateTime } from "./format";

export function Avatar({ id, size = 32 }: { id: UserId; size?: number }) {
    const u = users[id];
    return (
        <span
            className="inline-flex flex-none items-center justify-center rounded-full font-bold text-white"
            style={{ width: size, height: size, background: u.color, fontSize: size * 0.42 }}
            aria-hidden="true"
            >
            {u.name.charAt(0)}
        </span>
    );
}

const statusStyle: Record<RequestStatus, string> = {
    in_progress: "bg-amber-50 text-amber-700 ring-amber-200",
    returned: "bg-rose-50 text-rose-700 ring-rose-200",
    approved: "bg-brand-light text-brand-dark ring-brand/30",
    rejected: "bg-slate-100 text-slate-600 ring-slate-200",
    withdrawn: "bg-slate-100 text-slate-500 ring-slate-200",
};

export function StatusBadge({ status }: { status: RequestStatus }) {
    return (
        <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold ring-1 ${statusStyle[status]}`}>
            {statusLabels[status]}
        </span>
    );
}

export function TypeBadge({ type }: { type: RequestType }) {
    return (
        <span className="inline-block whitespace-nowrap rounded-md bg-navy/5 px-2 py-0.5 text-xs font-bold text-navy">
            {requestTypes[type].label}
        </span>
    );
}

const dot: Record<Step["status"], string> = {
    waiting: "bg-white border-2 border-slate-300 text-slate-400",
    current: "bg-amber-400 text-white ring-4 ring-amber-100",
    approved: "bg-brand text-white",
    returned: "bg-rose-500 text-white",
    rejected: "bg-slate-500 text-white",
    canceled: "bg-slate-100 border-2 border-slate-200 text-slate-300",
};

function DotIcon({ status, n }: { status: Step["status"]; n: number }) {
    if (status === "approved") return <svg viewBox="0 0 20 20" className="h-4 w-4"><path fill="currentColor" d="M7.6 14.2 3.4 10l1.4-1.4 2.8 2.8 7.6-7.6L16.6 5z" /></svg>;
    if (status === "returned") return <span className="text-sm font-black">↩</span>;
    if (status === "rejected") return <span className="text-sm font-black">×</span>;
    return <span className="text-xs font-bold">{n}</span>;
}

// 承認ルートを横に並べて、今どこにあるかを見せる
export function RouteSteps({ steps, applicantId, createdAt, compact = false }: { steps: Step[]; applicantId: UserId; createdAt: string; compact?: boolean }) {
    const all = [
        { key: "apply", label: "申請", who: applicantId, status: "approved" as Step["status"], at: createdAt },
        ...steps.map((s, i) => ({ key: `s${i}`, label: stepKindLabels[s.kind], who: s.approverId, status: s.status, at: s.actedAt })),
    ];
    return (
        <ol className="flex items-start overflow-x-auto pb-1">
            {all.map((s, i) => (
                <li key={s.key} className="flex min-w-0 flex-1 items-start">
                    <div className="flex min-w-[64px] flex-col items-center text-center">
                        <span className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${dot[s.status]}`}>
                            <DotIcon status={s.status} n={i} />
                        </span>
                        <span className="mt-1.5 text-[11px] font-bold text-ink-soft">{s.label}</span>
                        {!compact && (
                            <>
                                <span className="text-xs font-bold text-navy">{users[s.who].name.split(" ")[0]}</span>
                                <span className="text-[10px] text-ink-soft">
                                    {s.status === "current" ? "確認中" : s.at && ["approved", "returned", "rejected"].includes(s.status) ? dateTime(s.at) : ""}
                                </span>
                            </>
                        )}
                    </div>
                    {i < all.length - 1 && (
                        <span className={`mt-4 h-0.5 min-w-4 flex-1 ${all[i + 1].status === "approved" || all[i + 1].status === "current" || all[i + 1].status === "returned" || all[i + 1].status === "rejected" ? "bg-brand" : "bg-slate-200"}`} />
                    )}
                </li>
            ))}
        </ol>
    );
}
