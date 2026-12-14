import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import PageHeader from "@/components/site/PageHeader";
import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import Reveal from "@/components/site/Reveal";
import {
    otherSystems,
    systemWorks,
    websiteIndustries,
    websiteWorks,
} from "@/constants/site";

export const metadata: Metadata = {
    title: "実績",
    description: "業務システム20本以上、ホームページ約30件の制作実績。申請・稟議ワークフロー、契約管理、集計の自動化ツールなど。",
};

export default function WorksPage() {
    return (
        <>
            <PageHeader
                en="WORKS"
                title="実績"
                lead={<>
                    企業グループの社内SEとして作ってきた業務システムと、ホームページの一部をご紹介します。
                    <span className="mt-2 block text-sm text-ink-soft">
                        ※画面はすべて、実際のシステムの機能をもとに作り直したイメージです。社名・人名・金額などは架空のものです。
                    </span>
                </>}
                />

            {/* 業務システム・自動化 */}
            <section className="bg-white">
                <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
                    <SectionHeading
                        en="SYSTEM"
                        title="業務システム・自動化ツール"
                        lead="どれも、今も社内で使われているシステムです。ご予算や今お使いの環境に合わせて、ほかの構成でもお作りできます。"
                        />
                    <Reveal className="mb-14 flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-light px-6 py-5 sm:flex-row sm:items-center">
                        <p className="text-sm leading-relaxed text-navy">
                            <b className="text-base">すべての事例に、実際に触れるデモがあります。</b>
                            <span className="block text-ink-muted">ログイン不要・架空のデータで、ボタンを押したときの動きまで試せます。</span>
                        </p>
                        <Link href="/demo" target="_blank" className="flex-none rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark">デモ一覧を見る ↗</Link>
                    </Reveal>
                    <div className="grid gap-16">
                        {systemWorks.map((w, i) => (
                            <article
                                key={w.id}
                                id={w.id}
                                className="grid scroll-mt-24 items-start gap-8 md:grid-cols-2 md:gap-12"
                                >
                                <Reveal className={`group overflow-hidden rounded-2xl border border-navy/10 shadow-[0_10px_30px_rgba(30,50,80,.10)] ${i % 2 === 1 ? "md:order-2" : ""}`}>
                                    <Image
                                        src={w.image}
                                        alt={`${w.title}の画面イメージ`}
                                        width={1600}
                                        height={1200}
                                        className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                                        />
                                </Reveal>
                                <Reveal delay={0.15}>
                                    <p className="text-sm font-extrabold tracking-widest text-brand">CASE {String(i + 1).padStart(2, "0")}</p>
                                    <h3 className="mt-1 text-2xl font-extrabold leading-snug text-navy">{w.title}</h3>
                                    <p className="mt-3 leading-relaxed text-ink-muted">{w.summary}</p>

                                    <dl className="mt-6 grid gap-5 text-sm">
                                        <div>
                                            <dt className="font-extrabold text-navy">困っていたこと</dt>
                                            <dd className="mt-1.5 leading-relaxed text-ink-muted">{w.problem}</dd>
                                        </div>
                                        <div>
                                            <dt className="font-extrabold text-navy">作ったもの</dt>
                                            <dd className="mt-1.5">
                                                <ul className="grid gap-1.5 text-ink-muted">
                                                    {w.made.map((m) => (
                                                        <li key={m} className="flex gap-2 leading-relaxed">
                                                            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand" />
                                                            {m}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </dd>
                                        </div>
                                        {w.effect && (
                                            <div className="rounded-xl bg-brand-light px-5 py-4">
                                                <dt className="font-extrabold text-brand-dark">導入の効果</dt>
                                                <dd className="mt-1.5 leading-relaxed text-navy">{w.effect}</dd>
                                            </div>
                                        )}
                                    </dl>
                                    <p className="mt-5 text-xs font-bold text-ink-soft">使用技術：{w.tech}</p>
                                    {w.demoUrl && (
                                        <Link
                                            href={w.demoUrl}
                                            target="_blank"
                                            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-bold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-0.5 hover:bg-brand-dark"
                                            >
                                            <span className="rounded bg-white/20 px-1.5 py-0.5 text-[11px]">DEMO</span>
                                            実際に触ってみる ↗
                                        </Link>
                                    )}
                                </Reveal>
                            </article>
                        ))}
                    </div>

                    <div className="mt-16 rounded-2xl bg-paper p-7">
                        <h3 className="font-extrabold text-navy">そのほかに作ってきたシステム</h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {otherSystems.map((s) => (
                                <li key={s} className="rounded-full border border-navy/15 bg-white px-4 py-1.5 text-sm font-bold text-navy">{s}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ホームページ */}
            <section className="bg-paper">
                <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
                    <SectionHeading
                        en="WEBSITE"
                        title="ホームページ"
                        lead="約30件のうち、一部をご紹介します。制作から公開、その後の更新・運用まで担当しています。"
                        />
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {websiteWorks.map((w, i) => (
                            <Reveal as="article" key={w.id} delay={(i % 3) * 0.1} className="group scroll-mt-24 overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(30,50,80,.08)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(30,50,80,.14)]">
                                <div className="overflow-hidden border-b border-navy/10">
                                <Image
                                    src={w.image}
                                    alt={`${w.industry}のホームページのイメージ`}
                                    width={1600}
                                    height={1200}
                                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.04]"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-extrabold text-navy">{w.industry}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{w.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <p className="mt-6 text-sm text-ink-soft">※画像はイメージです（店名・写真などは差し替えています）。</p>

                    <div className="mt-12 rounded-2xl bg-white p-7">
                        <h3 className="font-extrabold text-navy">これまでに制作した業種</h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {websiteIndustries.map((s) => (
                                <li key={s} className="rounded-full bg-paper px-4 py-1.5 text-sm font-bold text-navy">{s}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <ContactCta />
        </>
    );
}
