import Link from "next/link";

import { users } from "./master";
import { yen, relative } from "./format";
import type { ApprovalRequest } from "./types";
import { Avatar, RouteSteps, StatusBadge, TypeBadge } from "./ui";

export default function RequestRow({ r, highlight = false }: { r: ApprovalRequest; highlight?: boolean }) {
    return (
        <Link
            href={`/demo/approval/requests/${r.id}`}
            className={`animate-pop-in grid grid-cols-1 gap-3 rounded-2xl border bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(30,50,80,.10)] md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-5 ${highlight ? "border-amber-300" : "border-navy/10"}`}
            >
            <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={r.status} />
                    <TypeBadge type={r.type} />
                    <span className="text-xs text-ink-soft">{r.no}</span>
                </div>
                <p className="mt-2 truncate font-bold text-navy">{r.title}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                    <span className="flex items-center gap-1.5"><Avatar id={r.applicantId} size={18} />{users[r.applicantId].name}</span>
                    <span className="font-bold text-navy">{yen(r.amount)}</span>
                    <span>更新 {relative(r.updatedAt)}</span>
                </div>
            </div>
            <div className="md:w-72">
                <RouteSteps steps={r.steps} applicantId={r.applicantId} createdAt={r.createdAt} compact />
            </div>
        </Link>
    );
}
