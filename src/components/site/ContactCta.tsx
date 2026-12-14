import Link from "next/link";

import Reveal from "./Reveal";

import { COCONALA_PROFILE_URL } from "@/constants/site";

export default function ContactCta() {
    return (
        <section className="bg-brand">
            <Reveal className="mx-auto max-w-4xl px-5 py-16 text-center text-white md:py-20">
                <h2 className="text-2xl font-extrabold leading-snug md:text-4xl">
                    「何を頼めばいいかわからない」<br className="md:hidden" />段階でも大丈夫です
                </h2>
                <p className="mt-5 leading-relaxed text-white/90 md:text-lg">
                    今の業務の流れや、困っていることをお聞かせください。<br className="hidden md:inline" />
                    必要なものを整理して、金額と期間をお伝えします。ご相談・お見積りは無料です。
                </p>
                <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link
                        href="/contact"
                        className="w-full rounded-full bg-white px-10 py-4 text-lg font-extrabold text-brand-dark shadow-lg transition-transform hover:-translate-y-0.5 sm:w-auto"
                        >
                        無料で相談する
                    </Link>
                    <a
                        href={COCONALA_PROFILE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full rounded-full border-2 border-white px-10 py-4 font-bold text-white transition-colors hover:bg-white/10 sm:w-auto"
                        >
                        ココナラから依頼する ↗
                    </a>
                </div>
                <p className="mt-5 text-sm text-white/80">メッセージには、原則24時間以内にお返事します。</p>
            </Reveal>
        </section>
    );
}
