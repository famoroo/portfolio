"use client";

import Link from "next/link";

import { ALERT_DAYS, statusOf } from "@/features/contract/data";
import { useContracts } from "@/features/contract/store";
import { ContractCard } from "@/features/contract/ui";
import { daysLeft, ymd } from "@/features/demo-kit/format";
import { HowTo, PageTitle, Stat, btnPrimary, card } from "@/features/demo-kit/ui";

export default function ContractHome() {
    const { contracts } = useContracts();
    const live = contracts.filter((c) => !c.canceled);
    const expired = contracts.filter((c) => statusOf(c) === "expired");
    const soon = contracts.filter((c) => statusOf(c) === "soon").sort((a, b) => daysLeft(a.end) - daysLeft(b.end));
    const recent = contracts
        .flatMap((c) => c.revisions.map((r) => ({ ...r, c })))
        .sort((a, b) => b.at.localeCompare(a.at))
        .slice(0, 6);

    return (
        <div className="grid grid-cols-1 gap-6">
            <PageTitle
                title="ホーム"
                lead="期限が近い契約と、最近の更新をまとめて確認できます。"
                action={<Link href="/demo/contract/new" className={btnPrimary}>＋ 契約を登録</Link>}
                />

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                <Stat label="有効な契約" value={live.length - expired.length} unit="件" />
                <Stat label={`${ALERT_DAYS}日以内に期限`} value={soon.length} unit="件" tone="amber" />
                <Stat label="期限切れ" value={expired.length} unit="件" tone="red" />
                <Stat label="取引先" value={new Set(live.map((c) => c.partner)).size} unit="社" />
            </div>

            <HowTo steps={[
                "「期限切れ・期限間近」の契約を開いて、「1年更新する」を押してみてください。",
                "「契約一覧」で品目や現場で絞り込み、そのままCSVで書き出せます。",
                "「契約一覧」の「CSV取り込み」で、Excelの台帳をまとめて登録できます。",
            ]} />

            {expired.length + soon.length > 0 && (
                <section>
                    <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold">
                        <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-sm text-white">{expired.length + soon.length}</span>
                        対応が必要な契約
                    </h2>
                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                        {[...expired, ...soon].map((c) => <ContractCard key={c.id} c={c} />)}
                    </div>
                </section>
            )}

            <section className={card}>
                <h2 className="mb-3 font-extrabold">最近の更新</h2>
                <ul className="divide-y divide-navy/5">
                    {recent.map((r, i) => (
                        <li key={`${r.c.id}-${i}`}>
                            <Link href={`/demo/contract/${r.c.id}`} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm hover:text-brand">
                                <span className="w-24 text-xs text-ink-soft">{ymd(r.at)}</span>
                                <span className="font-bold">{r.c.partner}</span>
                                <span className="text-ink-muted">{r.note}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
