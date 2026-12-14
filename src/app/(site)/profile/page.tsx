import type { Metadata } from "next";

import PageHeader from "@/components/site/PageHeader";
import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import Reveal from "@/components/site/Reveal";
import CountUp from "@/components/site/CountUp";
import {
    career,
    hobbies,
    schedule,
    skillGroups,
    stats,
} from "@/constants/site";

export const metadata: Metadata = {
    title: "プロフィール",
    description: "IT業界で約20年、そのうち14年は企業グループの社内SEをほぼ一人で担当。経歴・使っている技術・対応時間のご紹介です。",
};

export default function ProfilePage() {
    return (
        <>
            <PageHeader
                en="PROFILE"
                title="プロフィール"
                lead="はじめまして。「一人情シス」です。IT業界で約20年、そのうち14年は、約15社・200〜300名の企業グループで、社内SEをほぼ一人で担当しています。"
                />

            {/* ごあいさつ */}
            <section className="bg-white">
                <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
                    <div>
                        <SectionHeading en="MESSAGE" title="ごあいさつ" />
                        <div className="grid gap-5 leading-loose text-ink-muted">
                            <p>
                                社内SEとして、申請・稟議のワークフローや契約管理などの業務システムを20本以上、
                                グループ各社のホームページを約30件作ってきました。
                                パソコンやネットワークの管理、社員からの「困った」の相談まで、ITのことはほぼ一人で受け持っています。
                            </p>
                            <p>
                                ITが苦手な経営者の方や、パソコンに不慣れな現場の方と何度もお話ししながら作ってきたので、
                                専門用語を使わずにご説明するのが得意です。
                                「何を頼めばいいのかわからない」という段階でも、安心してご相談ください。
                            </p>
                            <p>
                                本業があるため、対応は平日の夜と土曜が中心です。
                                そのぶん、お引き受けする件数を絞り、一つひとつのご依頼にじっくり向き合います。
                            </p>
                        </div>
                    </div>
                    <div className="grid content-start gap-4">
                        {stats.map((st, i) => (
                            <Reveal key={st.label} delay={i * 0.1} className="flex items-center justify-between rounded-2xl bg-paper px-6 py-5">
                                <div>
                                    <p className="font-extrabold text-navy">{st.label}</p>
                                    <p className="mt-0.5 text-xs text-ink-soft">{st.note}</p>
                                </div>
                                <p className="text-navy">
                                    <CountUp value={st.value} className="text-4xl font-extrabold tabular-nums text-brand" />
                                    <span className="ml-1 font-extrabold">{st.unit}</span>
                                </p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 経歴 */}
            <section id="career" className="scroll-mt-20 bg-paper">
                <div className="mx-auto max-w-4xl px-5 py-16 md:py-24">
                    <SectionHeading en="CAREER" title="経歴" />
                    <ol className="relative grid gap-6 border-l-2 border-brand/25 pl-8">
                        {career.map((c, i) => (
                            <Reveal as="li" key={c.period} delay={i * 0.12} className="relative">
                                <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-paper bg-brand" />
                                <p className="text-sm font-extrabold text-brand">{c.period}</p>
                                <h3 className="mt-1 text-lg font-extrabold text-navy">{c.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{c.text}</p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            {/* 使っている技術 */}
            <section id="skills" className="scroll-mt-20 bg-white">
                <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
                    <SectionHeading
                        en="SKILLS"
                        title="使っている技術"
                        lead="AIの開発ツール（Claude Codeなど）も使い、作業時間を短くして、その分お求めやすい価格にしています。"
                        />
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {skillGroups.map((g, i) => (
                            <Reveal key={g.label} delay={i * 0.08} className="rounded-2xl border-2 border-navy/10 p-6">
                                <h3 className="font-extrabold text-brand">{g.label}</h3>
                                <ul className="mt-3 grid gap-2 text-sm font-bold text-navy">
                                    {g.items.map((it) => (
                                        <li key={it}>{it}</li>
                                    ))}
                                </ul>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 対応時間・趣味 */}
            <section className="bg-paper">
                <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-2 md:py-24">
                    <div className="rounded-2xl bg-white p-7 shadow-[0_10px_30px_rgba(30,50,80,.08)]">
                        <h2 className="text-xl font-extrabold text-navy">対応時間</h2>
                        <dl className="mt-5 grid gap-3">
                            {schedule.map((s) => (
                                <div key={s.label} className="flex justify-between border-b border-navy/10 pb-3">
                                    <dt className="font-bold text-ink-muted">{s.label}</dt>
                                    <dd className="font-extrabold text-navy">{s.value}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                            メッセージには、原則24時間以内にお返事します。
                            通話やオンラインでのお打ち合わせは、平日の夜または土曜で調整させてください。
                        </p>
                    </div>
                    <div className="rounded-2xl bg-white p-7 shadow-[0_10px_30px_rgba(30,50,80,.08)]">
                        <h2 className="text-xl font-extrabold text-navy">趣味</h2>
                        <ul className="mt-5 flex flex-wrap gap-2">
                            {hobbies.map((h) => (
                                <li key={h} className="rounded-full bg-brand-light px-4 py-1.5 font-bold text-brand-dark">{h}</li>
                            ))}
                        </ul>
                        <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                            20年以上前、好きなロックやパンクのCDを1枚ずつ紹介するWebサイトを作ったのが、ものづくりの始まりでした。
                            気になったことはとことん調べ、「もっと良くできそう」と思ったらすぐ手を動かす性格です。
                        </p>
                    </div>
                </div>
            </section>

            <ContactCta />
        </>
    );
}
