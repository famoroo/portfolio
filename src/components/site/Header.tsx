"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { SITE_NAME, SITE_TAGLINE } from "@/constants/site";

const navItems = [
    { href: "/#services", label: "できること" },
    { href: "/works", label: "実績" },
    { href: "/#flow", label: "ご依頼の流れ" },
    { href: "/profile", label: "プロフィール" },
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 border-b border-navy/10 bg-white/90 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
                <Link href="/" className="flex flex-col leading-tight" onClick={() => setOpen(false)}>
                    <span className="text-[11px] font-bold text-ink-soft">{SITE_TAGLINE}</span>
                    <span className="text-lg font-extrabold tracking-wide text-navy">{SITE_NAME}</span>
                </Link>

                <nav className="hidden items-center gap-7 md:flex">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`text-sm font-bold transition-colors hover:text-brand ${pathname === item.href ? "text-brand" : "text-navy"}`}
                            >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-dark"
                        >
                        無料で相談する
                    </Link>
                </nav>

                <button
                    type="button"
                    className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
                    aria-label={open ? "メニューを閉じる" : "メニューを開く"}
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                    >
                    <span className={`h-0.5 w-6 bg-navy transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
                    <span className={`h-0.5 w-6 bg-navy transition-opacity ${open ? "opacity-0" : ""}`} />
                    <span className={`h-0.5 w-6 bg-navy transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
                </button>
            </div>

            {open && (
                <nav className="border-t border-navy/10 bg-white px-5 pb-6 md:hidden">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="block border-b border-navy/5 py-4 font-bold text-navy"
                            >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        onClick={() => setOpen(false)}
                        className="mt-5 block rounded-full bg-brand py-3.5 text-center font-bold text-white"
                        >
                        無料で相談する
                    </Link>
                </nav>
            )}
        </header>
    );
}
