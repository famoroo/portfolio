"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const COMPANY_NAME = "株式会社サンプル商事";

export type NavItem = { href: string; label: string; icon: string; badge?: number };

export type Person = { id: string; name: string; sub: string; color: string; badge?: number };

export function Avatar({ name, color, size = 32 }: { name: string; color: string; size?: number }) {
    return (
        <span
            className="inline-flex flex-none items-center justify-center rounded-full font-bold text-white"
            style={{ width: size, height: size, background: color, fontSize: size * 0.42 }}
            aria-hidden
            >
            {name.slice(0, 1)}
        </span>
    );
}

/** 立場（ユーザー）を切り替えるメニュー */
export function PersonSwitcher({ people, currentId, onChange, caption }: {
    people: Person[];
    currentId: string;
    onChange: (id: string) => void;
    caption: string;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const me = people.find((p) => p.id === currentId) ?? people[0];

    useEffect(() => {
        const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
        document.addEventListener("click", close);
        return () => document.removeEventListener("click", close);
    }, []);

    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2.5 rounded-full border border-navy/10 bg-white py-1 pl-1 pr-3 text-left shadow-sm transition hover:border-brand"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={`今の立場：${me.name}（${me.sub}）。切り替える`}
                >
                <Avatar name={me.name} color={me.color} size={30} />
                <span className="hidden leading-tight sm:block">
                    <span className="block text-[10px] font-bold text-ink-soft">{me.sub}</span>
                    <span className="block text-sm font-bold text-navy">{me.name}</span>
                </span>
                <span className="text-xs text-ink-soft">▼</span>
            </button>
            {open && (
                <div className="absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-xl">
                    <p className="border-b border-navy/10 bg-paper px-4 py-2.5 text-xs font-bold text-ink-muted">{caption}</p>
                    <ul role="listbox">
                        {people.map((p) => (
                            <li key={p.id}>
                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={p.id === currentId}
                                    onClick={() => { onChange(p.id); setOpen(false); }}
                                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-brand-light ${p.id === currentId ? "bg-brand-light/60" : ""}`}
                                    >
                                    <Avatar name={p.name} color={p.color} />
                                    <span className="flex-1 leading-tight">
                                        <span className="block text-sm font-bold text-navy">{p.name}</span>
                                        <span className="block text-xs text-ink-soft">{p.sub}</span>
                                    </span>
                                    {!!p.badge && <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-white">{p.badge}</span>}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

/** すべてのデモで共通の画面の枠（デモの帯・ヘッダー・メニュー） */
export default function DemoShell({ basePath, systemName, icon, nav, right, onReset, ready, children }: {
    basePath: string;
    systemName: string;
    icon: string;
    nav: NavItem[];
    right?: React.ReactNode;
    onReset?: () => void;
    ready: boolean;
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const isActive = (href: string) => (href === basePath ? pathname === href : pathname.startsWith(href));

    const reset = () => {
        if (!onReset || !window.confirm("デモのデータを最初の状態に戻します。よろしいですか？")) return;
        onReset();
        router.push(basePath);
    };

    return (
        <div className="min-h-screen bg-paper">
            <div className="bg-navy px-4 py-2 text-center text-xs text-white/90 sm:text-sm">
                <span className="mr-2 rounded bg-brand px-1.5 py-0.5 text-[11px] font-bold text-white">デモ</span>
                会社名・人名・数値はすべて架空です。{onReset ? "操作した内容は、この端末のブラウザにだけ保存されます。" : "読み込んだデータはどこにも送信されません。"}
                {onReset && (
                    <button type="button" onClick={reset} className="ml-2 whitespace-nowrap font-bold text-brand underline-offset-2 hover:underline">
                        最初の状態に戻す
                    </button>
                )}
                <Link href="/demo" className="ml-3 whitespace-nowrap font-bold text-white/70 underline-offset-2 hover:text-white hover:underline">デモ一覧</Link>
            </div>

            <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
                    <Link href={basePath} className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-brand text-white">
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
                        </span>
                        <span className="min-w-0 leading-tight">
                            <span className="block text-[10px] font-bold text-ink-soft">{COMPANY_NAME}</span>
                            <span className="block truncate font-extrabold text-navy">{systemName}</span>
                        </span>
                    </Link>
                    {right}
                </div>
                {nav.length > 1 && (
                    <nav className="flex overflow-x-auto border-t border-navy/5 md:hidden">
                        {nav.map((n) => (
                            <Link key={n.href} href={n.href} className={`flex-1 whitespace-nowrap px-3 py-2.5 text-center text-xs font-bold ${isActive(n.href) ? "border-b-2 border-brand text-brand" : "text-ink-muted"}`}>
                                {n.label}
                                {!!n.badge && <span className="ml-1 rounded-full bg-amber-400 px-1.5 text-[10px] text-white">{n.badge}</span>}
                            </Link>
                        ))}
                    </nav>
                )}
            </header>

            <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 md:px-6 md:py-8">
                {nav.length > 1 && (
                    <aside className="hidden w-52 flex-none md:block">
                        <nav className="sticky top-24 grid gap-1">
                            {nav.map((n) => (
                                <Link
                                    key={n.href}
                                    href={n.href}
                                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${isActive(n.href) ? "bg-white text-brand shadow-sm" : "text-ink-muted hover:bg-white/70 hover:text-navy"}`}
                                    >
                                    <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={n.icon} /></svg>
                                    {n.label}
                                    {!!n.badge && <span className="ml-auto rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-bold text-white">{n.badge}</span>}
                                </Link>
                            ))}
                        </nav>
                    </aside>
                )}
                <main className="min-w-0 flex-1">
                    {ready ? children : <div className="h-64 animate-pulse rounded-2xl bg-white" />}
                </main>
            </div>
        </div>
    );
}

export const icons = {
    home: "M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    list: "M4 5h16M4 12h16M4 19h10",
    plus: "M12 5v14M5 12h14",
    board: "M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z",
    chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    edit: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
    upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
    doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
    users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 1 0 0-6M22 21c0-3-2-5-5-5.5",
    contract: "M6 3h9l4 4v14H6zM9 12h7M9 16h5M9 8h3",
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
    table: "M3 5h18v14H3zM3 10h18M3 15h18M9 5v14",
};
