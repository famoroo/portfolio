"use client";

import { BarChart, SINGLE } from "@/features/demo-kit/charts";
import { downloadCsv } from "@/features/demo-kit/csv";
import { num, yen } from "@/features/demo-kit/format";
import { PageTitle, Stat, btnGhost, card } from "@/features/demo-kit/ui";
import { categories, stageLabel } from "@/features/inquiry/data";
import { useInquiry } from "@/features/inquiry/store";

const WON = ["contracted", "arranged", "done"];

export default function Summary() {
    const { cases } = useInquiry();
    const decided = cases.filter((c) => WON.includes(c.stage) || c.stage === "lost");
    const won = cases.filter((c) => WON.includes(c.stage));
    const rate = decided.length ? (won.length / decided.length) * 100 : 0;
    const open = cases.filter((c) => !["done", "lost"].includes(c.stage));

    // 過去6か月の受付件数
    const months = Array.from({ length: 6 }, (_, i) => {
        const d = new Date();
        d.setDate(1);
        d.setMonth(d.getMonth() - 5 + i);
        return { key: `${d.getFullYear()}-${d.getMonth()}`, label: `${d.getMonth() + 1}月` };
    });
    const perMonth = months.map((m) => cases.filter((c) => {
        const d = new Date(c.createdAt);
        return `${d.getFullYear()}-${d.getMonth()}` === m.key;
    }).length);

    const rows = categories.map((cat) => {
        const list = cases.filter((c) => c.category === cat);
        const w = list.filter((c) => WON.includes(c.stage));
        const l = list.filter((c) => c.stage === "lost");
        return { cat, total: list.length, open: list.filter((c) => !["done", "lost"].includes(c.stage)).length, won: w.length, lost: l.length, amount: w.reduce((a, c) => a + (c.amount ?? 0), 0) };
    });

    return (
        <div className="grid grid-cols-1 gap-5">
            <PageTitle
                title="集計"
                lead="案件を進めると、その場で数字が変わります。"
                action={<button type="button" className={btnGhost} onClick={() => downloadCsv("案件一覧.csv", [["案件番号", "お客様", "種類", "段階", "見積金額", "受付日"], ...cases.map((c) => [c.no, c.customer, c.category, stageLabel(c.stage), c.amount ?? "", c.createdAt.slice(0, 10)])])}>案件一覧をCSV出力</button>}
                />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                <Stat label="対応中の案件" value={open.length} unit="件" tone="amber" />
                <Stat label="成約した案件" value={won.length} unit="件" tone="green" />
                <Stat label="成約率" value={num(rate)} unit="%" note={`結果が出た${decided.length}件のうち`} />
                <Stat label="成約金額の合計" value={yen(won.reduce((a, c) => a + (c.amount ?? 0), 0))} />
            </div>
            <section className={card}>
                <h2 className="mb-3 font-extrabold">受付件数の推移（過去6か月）</h2>
                <BarChart labels={months.map((m) => m.label)} series={[{ name: "受付件数", color: SINGLE, values: perMonth }]} unit="件" />
            </section>
            <section className={`${card} overflow-x-auto`}>
                <h2 className="mb-3 font-extrabold">種類別</h2>
                <table className="w-full min-w-[560px] text-sm">
                    <thead className="border-b border-navy/10 text-left text-xs text-ink-soft">
                        <tr><th className="py-2 pr-3">種類</th><th className="py-2 pr-3 text-right">受付</th><th className="py-2 pr-3 text-right">対応中</th><th className="py-2 pr-3 text-right">成約</th><th className="py-2 pr-3 text-right">失注</th><th className="py-2 text-right">成約金額</th></tr>
                    </thead>
                    <tbody className="divide-y divide-navy/5">
                        {rows.map((r) => (
                            <tr key={r.cat}>
                                <td className="py-2.5 pr-3 font-bold">{r.cat}</td>
                                <td className="py-2.5 pr-3 text-right">{r.total}</td>
                                <td className="py-2.5 pr-3 text-right">{r.open}</td>
                                <td className="py-2.5 pr-3 text-right font-bold text-brand-dark">{r.won}</td>
                                <td className="py-2.5 pr-3 text-right text-ink-soft">{r.lost}</td>
                                <td className="py-2.5 text-right font-bold">{yen(r.amount)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
}
