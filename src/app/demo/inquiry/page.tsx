"use client";

import Link from "next/link";
import { useState } from "react";

import { HowTo, PageTitle, btnPrimary, inputCls } from "@/features/demo-kit/ui";
import { personOf, stages } from "@/features/inquiry/data";
import { isMine, useInquiry } from "@/features/inquiry/store";
import { CaseCard } from "@/features/inquiry/ui";

export default function Board() {
    const { cases, me } = useInquiry();
    const [q, setQ] = useState("");
    const [onlyMine, setOnlyMine] = useState(false);
    const list = cases
        .filter((c) => !q || `${c.customer}${c.category}${c.no}${c.content}`.includes(q))
        .filter((c) => !onlyMine || c.assignee === me)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const lost = list.filter((c) => c.stage === "lost");
    const mine = cases.filter((c) => isMine(c, me)).length;

    return (
        <div className="grid grid-cols-1 gap-5">
            <PageTitle
                title="案件ボード"
                lead={`${personOf(me).name}さんの対応待ちは ${mine}件 です（黄色の枠）。`}
                action={<Link href="/demo/inquiry/new" className={btnPrimary}>＋ 問い合わせを受付</Link>}
                />
            <HowTo steps={[
                "現場の中村さんのまま、「受付」の案件を開いて営業へ引き継いでみてください。",
                "右上で引き継いだ営業担当に切り替えると「新着」が届いています。見積金額を入れて契約へ。",
                "業務部の松本さんで作業日を決め、完了まで進めると「集計」に反映されます。",
            ]} />

            <div className="flex flex-wrap items-center gap-3">
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="お客様名・内容で検索" className={`${inputCls} max-w-xs`} aria-label="検索" />
                <label className="flex items-center gap-2 text-sm font-bold text-ink-muted">
                    <input type="checkbox" checked={onlyMine} onChange={(e) => setOnlyMine(e.target.checked)} className="h-4 w-4 accent-brand" />
                    自分の担当だけ
                </label>
            </div>

            <div className="-mx-4 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
                <div className="grid min-w-[880px] grid-cols-5 gap-3">
                    {stages.map((s) => {
                        const col = list.filter((c) => c.stage === s.id);
                        return (
                            <section key={s.id} className="rounded-2xl bg-navy/[0.04] p-2.5">
                                <h2 className="mb-2.5 flex items-center justify-between px-1.5 text-sm font-extrabold">
                                    <span>{s.label}{s.who && <span className="ml-1.5 text-[11px] font-bold text-ink-soft">{s.who}</span>}</span>
                                    <span className="rounded-full bg-white px-2 text-xs text-ink-muted">{col.length}</span>
                                </h2>
                                <div className="grid gap-2.5">
                                    {col.map((c) => <CaseCard key={c.id} c={c} me={me} />)}
                                    {col.length === 0 && <p className="py-6 text-center text-xs text-ink-soft">なし</p>}
                                </div>
                            </section>
                        );
                    })}
                </div>
            </div>
            {lost.length > 0 && (
                <p className="text-xs text-ink-soft">失注：{lost.map((c) => <Link key={c.id} href={`/demo/inquiry/${c.id}`} className="mr-2 font-bold hover:text-brand">{c.customer}</Link>)}</p>
            )}
        </div>
    );
}
