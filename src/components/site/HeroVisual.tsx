"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

function BrowserFrame({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
    return (
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_rgba(30,50,80,.18)]">
            <div className="flex items-center gap-1.5 border-b border-navy/10 bg-paper px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]/70" />
            </div>
            <Image src={src} alt={alt} width={1600} height={1200} priority={priority} className="h-auto w-full" />
        </div>
    );
}

// ファーストビューの画像：画面イメージを2枚重ね、効果のバッジを浮かせる
export default function HeroVisual() {
    const reduce = useReducedMotion();
    const float = (d: number) =>
        reduce ? {} : { y: [0, -10, 0], transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const, delay: d } };

    return (
        <div className="relative pb-10 pl-4 md:pb-16 md:pl-10 md:pt-[20%]">
            {/* 後ろの画面 */}
            <div
                className="animate-fade-up absolute right-[-4%] top-0 hidden w-[66%] rotate-[2deg] md:block"
                style={{ animationDelay: ".45s" }}
                >
                <BrowserFrame src="/images/works/05_monitor.jpg" alt="業績モニタリングシステムの画面イメージ" />
            </div>

            {/* 手前の画面 */}
            <div
                className="animate-fade-up relative md:w-[86%]"
                style={{ animationDelay: ".2s" }}
                >
                <motion.div animate={float(0)}>
                    <BrowserFrame src="/images/works/01_approval.jpg" alt="申請・稟議ワークフローシステムの画面イメージ" priority />
                </motion.div>
            </div>

            {/* 効果のバッジ */}
            <div
                className="animate-fade-up absolute bottom-0 left-0 z-10 md:-left-4"
                style={{ animationDelay: ".8s" }}
                >
                <motion.div animate={float(1.2)} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-[0_14px_36px_rgba(30,50,80,.18)]">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-brand-light text-brand">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 7h16M4 12h10M4 17h7" />
                        </svg>
                    </span>
                    <div>
                        <p className="text-xs font-bold text-ink-soft">紙の削減（導入実績）</p>
                        <p className="text-lg font-extrabold text-navy">年間 <span className="text-brand">約36,000</span> 枚</p>
                    </div>
                </motion.div>
            </div>

            <div
                className="animate-fade-up absolute right-0 top-[38%] z-10 md:right-0 md:top-[56%]"
                style={{ animationDelay: "1.05s" }}
                >
                <motion.div animate={float(2.4)} className="flex items-center gap-2.5 rounded-full bg-navy px-4 py-2.5 text-white shadow-[0_14px_36px_rgba(30,50,80,.25)]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand">
                        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true"><path fill="currentColor" d="M7.6 14.2 3.4 10l1.4-1.4 2.8 2.8 7.6-7.6L16.6 5z" /></svg>
                    </span>
                    <span className="text-sm font-extrabold">どこからでも承認</span>
                </motion.div>
            </div>
        </div>
    );
}
