"use client";

import Link from "next/link";

import { daysLeft, ymd } from "@/features/demo-kit/format";
import { Badge, HowTo, PageTitle, Stat } from "@/features/demo-kit/ui";
import { pending, progress } from "@/features/onboarding/data";
import { Progress, useViewer, useVisibleHires } from "@/features/onboarding/ui";

export default function Hires() {
    const hires = [...useVisibleHires()].sort((a, b) => a.joinDate.localeCompare(b.joinDate));
    const v = useViewer();
    const upcoming = hires.filter((h) => daysLeft(h.joinDate) >= 0);
    const missing = hires.reduce((a, h) => a + pending(h).length, 0);
    const waiting = hires.reduce((a, h) => a + h.docs.filter((d) => d.status === "submitted").length, 0);

    return (
        <div className="grid grid-cols-1 gap-5">
            <PageTitle title="入社予定者" lead={v.hr ? "全部署の入社予定者と、書類の提出状況です。" : `${v.dept}の入社予定者だけが表示されています。`} />
            <div className="grid grid-cols-3 gap-3">
                <Stat label="これから入社" value={upcoming.length} unit="名" />
                <Stat label="未提出・再提出" value={missing} unit="件" tone="red" />
                <Stat label="確認待ち" value={waiting} unit="件" tone="amber" />
            </div>
            <HowTo steps={[
                "人事部の西村さんのまま、入社予定者を開いて書類を「確認OK」にしてみてください。",
                "書類に不備があれば「再提出を依頼」。理由が記録され、未提出の一覧にも出ます。",
                "右上で営業部の鈴木部長に切り替えると、口座や年金番号などは見られなくなります。",
            ]} />
            <div className="grid grid-cols-1 gap-3">
                {hires.map((h) => {
                    const left = daysLeft(h.joinDate);
                    const miss = pending(h).length;
                    return (
                        <Link key={h.id} href={`/demo/onboarding/${h.id}`} className="animate-pop-in grid grid-cols-1 items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_10px_30px_rgba(30,50,80,.06)] transition hover:-translate-y-0.5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)] md:p-5">
                            <div>
                                <p className="text-xs text-ink-soft">{h.kana}</p>
                                <p className="text-lg font-extrabold text-navy">{h.name}</p>
                                <p className="text-xs text-ink-muted">{h.dept}・{h.position}</p>
                            </div>
                            <div className="text-sm">
                                <p className="text-xs font-bold text-ink-soft">入社日</p>
                                <p className="font-bold">{ymd(h.joinDate)} <span className={`ml-1 text-xs ${left < 0 ? "text-ink-soft" : left <= 7 ? "text-rose-600" : "text-ink-muted"}`}>{left < 0 ? "入社済み" : left === 0 ? "今日" : `あと${left}日`}</span></p>
                            </div>
                            <div className="grid gap-1.5">
                                <Progress value={progress(h)} />
                                <div className="flex gap-1.5">{miss > 0 ? <Badge tone="red">未提出・再提出 {miss}件</Badge> : <Badge tone="green">そろっています</Badge>}</div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
