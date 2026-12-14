"use client";

import Link from "next/link";

import { daysLeft, ymd } from "@/features/demo-kit/format";
import { Badge, Empty, PageTitle, card } from "@/features/demo-kit/ui";
import { docStatus, docTypes } from "@/features/onboarding/data";
import { useVisibleHires } from "@/features/onboarding/ui";

export default function Pending() {
    const rows = useVisibleHires()
        .filter((h) => daysLeft(h.joinDate) >= -30)
        .flatMap((h) => h.docs.filter((d) => d.status === "none" || d.status === "redo").map((d) => ({ h, d, t: docTypes.find((x) => x.id === d.type)! })))
        .sort((a, b) => a.h.joinDate.localeCompare(b.h.joinDate) || (a.d.status === "redo" ? -1 : 1));

    return (
        <div className="grid grid-cols-1 gap-5">
            <PageTitle title="未提出・再提出の書類" lead="入社日が近い人から順に並んでいます。紙のチェック表を見比べる必要はありません。" />
            {rows.length === 0 ? <Empty>未提出の書類はありません 🎉</Empty> : (
                <div className={`${card} overflow-x-auto !p-0`}>
                    <table className="w-full min-w-[600px] text-sm">
                        <thead className="border-b border-navy/10 text-left text-xs text-ink-soft">
                            <tr><th className="px-4 py-3">入社日</th><th className="px-4 py-3">氏名</th><th className="px-4 py-3">書類</th><th className="px-4 py-3">状態</th></tr>
                        </thead>
                        <tbody className="divide-y divide-navy/5">
                            {rows.map(({ h, d, t }) => {
                                const left = daysLeft(h.joinDate);
                                return (
                                    <tr key={`${h.id}-${t.id}`} className="hover:bg-brand-light/40">
                                        <td className="px-4 py-3">{ymd(h.joinDate)}<span className={`block text-xs ${left < 0 ? "font-bold text-rose-600" : "text-ink-soft"}`}>{left < 0 ? "入社済み・要対応" : `あと${left}日`}</span></td>
                                        <td className="px-4 py-3"><Link href={`/demo/onboarding/${h.id}`} className="font-bold text-navy hover:text-brand">{h.name}</Link><span className="block text-xs text-ink-soft">{h.dept}</span></td>
                                        <td className="px-4 py-3 font-bold">{t.name}</td>
                                        <td className="px-4 py-3"><Badge tone={docStatus[d.status].tone}>{docStatus[d.status].label}</Badge>{d.note && <span className="mt-1 block text-xs text-rose-600">{d.note}</span>}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
