import Link from "next/link";

import { COCONALA_PROFILE_URL, SITE_NAME, SITE_TAGLINE } from "@/constants/site";

export default function Footer() {
    return (
        <footer className="bg-navy text-white">
            <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1fr_auto]">
                <div>
                    <p className="text-xs font-bold text-white/60">{SITE_TAGLINE}</p>
                    <p className="mt-1 text-2xl font-extrabold">{SITE_NAME}</p>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
                        業務システムの開発、集計作業の自動化、既存システムの改修、ホームページ制作を承っています。
                        平日夜と土曜に対応しています。
                    </p>
                </div>
                <nav className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm font-bold">
                    <Link href="/#services" className="hover:text-brand">できること</Link>
                    <Link href="/works" className="hover:text-brand">実績</Link>
                    <Link href="/#flow" className="hover:text-brand">ご依頼の流れ</Link>
                    <Link href="/profile" className="hover:text-brand">プロフィール</Link>
                    <Link href="/#faq" className="hover:text-brand">よくある質問</Link>
                    <Link href="/contact" className="hover:text-brand">お問い合わせ</Link>
                    <a href={COCONALA_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                        ココナラのページ ↗
                    </a>
                </nav>
            </div>
            <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
                © {new Date().getFullYear()} {SITE_NAME}
            </div>
        </footer>
    );
}
