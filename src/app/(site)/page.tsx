import Image from "next/image";
import Link from "next/link";


import SectionHeading from "@/components/site/SectionHeading";
import ContactCta from "@/components/site/ContactCta";
import Reveal from "@/components/site/Reveal";
import CountUp from "@/components/site/CountUp";
import HeroVisual from "@/components/site/HeroVisual";
import ImageMarquee from "@/components/site/ImageMarquee";
import ServiceIcon from "@/components/site/ServiceIcon";
import {
    faqs,
    flow,
    services,
    stats,
    strengths,
    systemWorks,
    websiteWorks,
    worries,
} from "@/constants/site";

function Check() {
    return (
        <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 flex-none text-brand" aria-hidden="true">
            <path fill="currentColor" d="M7.6 14.2 3.4 10l1.4-1.4 2.8 2.8 7.6-7.6L16.6 5z" />
        </svg>
    );
}

export default function Home() {
    const pickupSystems = systemWorks.slice(0, 3);

    return (
        <>
            {/* ファーストビュー */}
            <section className="bg-grid relative overflow-hidden">
                <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.05fr_1fr] md:py-24">
                    <div className="animate-fade-up">
                        <p className="inline-block rounded-full bg-brand-light px-4 py-1.5 text-sm font-bold text-brand-dark">
                            IT担当がいない会社の「外注の情シス」
                        </p>
                        <h1 className="mt-6 text-4xl font-extrabold leading-tight text-navy md:text-6xl">
                            紙・Excelの業務を、<br />
                            <span className="text-brand">Webシステム</span>に。
                        </h1>
                        <p className="mt-6 text-lg leading-relaxed text-ink-muted">
                            申請・稟議・契約・案件管理を、御社の業務に合わせて、<br className="hidden lg:inline" />
                            必要な機能だけに絞って作ります。
                        </p>
                        <ul className="mt-7 flex flex-wrap gap-2.5">
                            {["業務システム20本以上", "社内SE歴14年", "ITが苦手な方も安心"].map((t) => (
                                <li key={t} className="rounded-full border-2 border-navy bg-white px-4 py-1.5 text-sm font-extrabold text-navy">
                                    {t}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                            <Link
                                href="/contact"
                                className="rounded-full bg-brand px-9 py-4 text-center text-lg font-extrabold text-white shadow-lg shadow-brand/30 transition-transform hover:-translate-y-0.5"
                                >
                                無料で相談する
                            </Link>
                            <Link
                                href="/works"
                                className="rounded-full border-2 border-navy/15 bg-white px-9 py-4 text-center font-bold text-navy transition-colors hover:border-brand hover:text-brand"
                                >
                                実績を見る
                            </Link>
                        </div>
                    </div>

                    <div>
                        <HeroVisual />
                        <p className="mt-3 text-right text-xs text-ink-soft">※画面はイメージです（データはすべて架空です）</p>
                    </div>
                </div>
                {/* 背景の飾り */}
                <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-brand/10 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-32 h-[320px] w-[320px] rounded-full bg-navy/5 blur-3xl" />
            </section>

            {/* お悩み */}
            <section className="bg-white">
                <div className="mx-auto max-w-4xl px-5 py-16 md:py-24">
                    <SectionHeading
                        en="WORRIES"
                        title="こんなことで、困っていませんか？"
                        center
                        />
                    <ul className="grid gap-3">
                        {worries.map((w, i) => (
                            <Reveal as="li" key={w} delay={i * 0.08} y={16} className="flex items-start gap-3 rounded-xl border border-navy/10 bg-paper px-5 py-4 font-bold text-navy">
                                <Check />
                                <span>{w}</span>
                            </Reveal>
                        ))}
                    </ul>
                    <Reveal delay={0.2}>
                    <p className="mt-10 text-center text-xl font-extrabold leading-relaxed text-navy md:text-2xl">
                        社内に情シスがいる会社のように、<br className="md:hidden" />
                        <span className="text-brand">ITの困りごとをまとめて</span>お任せください。
                    </p>
                    </Reveal>
                </div>
            </section>

            {/* できること */}
            <section id="services" className="bg-paper">
                <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
                    <SectionHeading
                        en="SERVICES"
                        title="できること"
                        lead="ご相談の多い4つのサービスです。どれに当てはまるかわからない場合も、そのままご相談ください。"
                        />
                    <div className="grid gap-6 md:grid-cols-2">
                        {services.map((s, i) => (
                            <Reveal as="article" key={s.id} delay={(i % 2) * 0.12} className="group flex flex-col rounded-2xl bg-white p-7 shadow-[0_10px_30px_rgba(30,50,80,.08)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(30,50,80,.14)]">
                                <div className="flex items-center gap-4">
                                    <ServiceIcon id={s.id} />
                                    <div>
                                        <span className="text-xs font-extrabold tracking-widest text-brand">{s.no}</span>
                                        <h3 className="text-xl font-extrabold text-navy">{s.title}</h3>
                                    </div>
                                </div>
                                <p className="mt-3 font-bold leading-relaxed text-ink-muted">{s.catch}</p>
                                <ul className="mt-5 grid gap-2 text-sm text-navy">
                                    {s.points.map((p) => (
                                        <li key={p} className="flex gap-2">
                                            <Check />
                                            <span className="leading-relaxed">{p}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-auto pt-6">
                                    <div className="flex flex-wrap items-end justify-between gap-2 rounded-xl bg-brand-light px-5 py-4">
                                        <div>
                                            <p className="text-2xl font-extrabold text-brand-dark">{s.price}</p>
                                            <p className="mt-0.5 text-xs text-ink-muted">{s.priceNote}</p>
                                        </div>
                                        <p className="text-sm font-bold text-navy">期間の目安：{s.period}</p>
                                    </div>
                                    <a
                                        href={s.coconalaUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-3 inline-block text-sm font-bold text-ink-soft underline-offset-4 hover:text-brand hover:underline"
                                        >
                                        ココナラの出品ページを見る ↗
                                    </a>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <p className="mt-6 text-sm leading-relaxed text-ink-soft">
                        ※金額は税込・基本プランの目安です。内容を伺ってから正式にお見積りします。
                        期間は、ご要望の整理や素材がそろってからの日数です。
                    </p>
                </div>
            </section>

            {/* 実績 */}
            <section className="bg-white">
                <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
                    <SectionHeading en="WORKS" title="これまでに作ってきたもの" />
                    <div className="grid gap-4 sm:grid-cols-3">
                        {stats.map((st, i) => (
                            <Reveal key={st.label} delay={i * 0.1} className="rounded-2xl border-2 border-navy/10 p-6 text-center">
                                <p className="text-sm font-bold text-ink-muted">{st.label}</p>
                                <p className="mt-2 text-navy">
                                    <CountUp value={st.value} className="text-5xl font-extrabold tabular-nums text-brand" />
                                    <span className="ml-1 text-xl font-extrabold">{st.unit}</span>
                                </p>
                                <p className="mt-2 text-xs text-ink-soft">{st.note}</p>
                            </Reveal>
                        ))}
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {pickupSystems.map((w, i) => (
                            <Reveal key={w.id} delay={i * 0.12}>
                                <Link
                                    href={`/works#${w.id}`}
                                    className="group block h-full overflow-hidden rounded-2xl border border-navy/10 bg-paper transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(30,50,80,.14)]"
                                    >
                                    <div className="overflow-hidden">
                                        <Image
                                            src={w.image}
                                            alt={`${w.title}の画面イメージ`}
                                            width={1600}
                                            height={1200}
                                            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.04]"
                                            />
                                    </div>
                                    <div className="p-6">
                                        <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">業務システム</span>
                                        {w.demoUrl && <span className="ml-2 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">デモあり</span>}
                                        <h3 className="mt-3 text-lg font-extrabold text-navy">{w.title}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{w.summary}</p>
                                        <p className="mt-4 text-sm font-bold text-brand">詳しく見る →</p>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal className="mt-16">
                        <h3 className="mb-5 text-center font-extrabold text-navy">
                            ホームページは<span className="text-brand">約30件</span>。産廃・解体・遺品整理など、さまざまな業種で
                        </h3>
                        <ImageMarquee items={websiteWorks.map((w) => ({ id: w.id, image: w.image, label: w.industry }))} />
                    </Reveal>

                    <div className="mt-10 text-center">
                        <Link
                            href="/works"
                            className="inline-block rounded-full border-2 border-navy px-10 py-3.5 font-bold text-navy transition-colors hover:bg-navy hover:text-white"
                            >
                            実績をすべて見る
                        </Link>
                    </div>
                </div>
            </section>

            {/* 大切にしていること */}
            <section className="bg-grid bg-paper">
                <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
                    <SectionHeading en="POLICY" title="大切にしていること" />
                    <div className="grid gap-6 md:grid-cols-3">
                        {strengths.map((s, i) => (
                            <Reveal key={s.title} delay={i * 0.12} className="rounded-2xl bg-white p-7 shadow-[0_10px_30px_rgba(30,50,80,.08)]">
                                <p className="text-4xl font-extrabold text-brand/30">0{i + 1}</p>
                                <h3 className="mt-2 text-lg font-extrabold leading-snug text-navy">{s.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{s.text}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ご依頼の流れ */}
            <section id="flow" className="bg-white">
                <div className="mx-auto max-w-4xl px-5 py-16 md:py-24">
                    <SectionHeading en="FLOW" title="ご依頼の流れ" />
                    <ol className="relative grid gap-5 before:absolute before:bottom-6 before:left-[23px] before:top-6 before:w-0.5 before:bg-brand/25">
                        {flow.map((f, i) => (
                            <Reveal as="li" key={f.title} delay={i * 0.1} y={20} className="relative flex gap-5">
                                <span className="z-10 flex h-12 w-12 flex-none items-center justify-center rounded-full bg-brand text-lg font-extrabold text-white">
                                    {i + 1}
                                </span>
                                <div className="flex-1 rounded-xl border border-navy/10 bg-paper px-5 py-4">
                                    <h3 className="font-extrabold text-navy">{f.title}</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{f.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            {/* よくある質問 */}
            <section id="faq" className="bg-paper">
                <div className="mx-auto max-w-4xl px-5 py-16 md:py-24">
                    <SectionHeading en="FAQ" title="よくある質問" />
                    <div className="grid gap-3">
                        {faqs.map((f, i) => (
                            <Reveal key={f.q} delay={i * 0.06} y={16}>
                            <details className="group rounded-xl bg-white px-6 py-5 shadow-[0_4px_16px_rgba(30,50,80,.06)]">
                                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-extrabold text-navy">
                                    <span><span className="mr-2 text-brand">Q.</span>{f.q}</span>
                                    <span className="mt-0.5 text-brand transition-transform group-open:rotate-45">＋</span>
                                </summary>
                                <p className="mt-4 border-t border-navy/10 pt-4 text-sm leading-relaxed text-ink-muted">{f.a}</p>
                            </details>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <ContactCta />
        </>
    );
}
