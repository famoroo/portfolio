import Link from "next/link";

import { daysLeft, elapsedPct, ymd } from "@/features/demo-kit/format";
import { Badge } from "@/features/demo-kit/ui";
import { kindLabels, statusInfo, statusOf, type Contract } from "./data";

export function StatusBadge({ c }: { c: Contract }) {
    const s = statusInfo[statusOf(c)];
    return <Badge tone={s.tone}>{s.label}</Badge>;
}

export function KindBadge({ c }: { c: Contract }) {
    return <Badge tone={c.kind === "collect" ? "blue" : "navy"}>{kindLabels[c.kind]}</Badge>;
}

export function LeftDays({ c }: { c: Contract }) {
    if (c.canceled) return <span className="text-ink-soft">—</span>;
    const left = daysLeft(c.end);
    if (left < 0) return <b className="text-rose-600">{-left}日超過</b>;
    return <b className={left <= 60 ? "text-amber-600" : "text-navy"}>あと{left}日</b>;
}

/** 契約期間のうち、どこまで進んだか */
export function PeriodBar({ c }: { c: Contract }) {
    const pct = elapsedPct(c.start, c.end);
    const st = statusOf(c);
    const color = st === "expired" ? "bg-rose-400" : st === "soon" ? "bg-amber-400" : st === "canceled" ? "bg-slate-300" : "bg-brand";
    return (
        <div>
            <div className="flex justify-between text-xs text-ink-soft"><span>{ymd(c.start)}</span><span>{ymd(c.end)}</span></div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-navy/5">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
            </div>
        </div>
    );
}

export function ContractCard({ c }: { c: Contract }) {
    return (
        <Link href={`/demo/contract/${c.id}`} className="animate-pop-in grid grid-cols-1 gap-3 rounded-2xl bg-white p-4 shadow-[0_10px_30px_rgba(30,50,80,.06)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(30,50,80,.12)] md:p-5">
            <div className="flex flex-wrap items-center gap-2">
                <StatusBadge c={c} />
                <KindBadge c={c} />
                <span className="text-xs text-ink-soft">{c.no}</span>
                <span className="ml-auto text-sm"><LeftDays c={c} /></span>
            </div>
            <div>
                <p className="font-extrabold text-navy">{c.partner}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{c.items.join("・")} ／ {c.sites.join("・")}</p>
            </div>
            <PeriodBar c={c} />
        </Link>
    );
}
