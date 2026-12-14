"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { COMPANY_NAME, userList, users } from "./master";
import { isMyTurn, useApproval } from "./store";
import { Avatar } from "./ui";

function UserSwitcher() {
    const { currentUserId, switchUser, requests } = useApproval();
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const me = users[currentUserId];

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
                >
                <Avatar id={me.id} size={30} />
                <span className="hidden leading-tight sm:block">
                    <span className="block text-[10px] font-bold text-ink-soft">{me.dept} {me.title}</span>
                    <span className="block text-sm font-bold text-navy">{me.name}</span>
                </span>
                <span className="text-xs text-ink-soft">▼</span>
            </button>
            {open && (
                <div className="absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-xl">
                    <p className="border-b border-navy/10 bg-paper px-4 py-2.5 text-xs font-bold text-ink-muted">
                        立場を切り替えて、承認の流れを試せます
                    </p>
                    <ul role="listbox">
                        {userList.map((u) => {
                            const todo = requests.filter((r) => isMyTurn(r, u.id)).length;
                            return (
                                <li key={u.id}>
                                    <button
                                        type="button"
                                        role="option"
                                        aria-selected={u.id === currentUserId}
                                        aria-label={`${u.name}（${u.dept} ${u.title}）に切り替える`}
                                        onClick={() => { switchUser(u.id); setOpen(false); }}
                                        className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-brand-light ${u.id === currentUserId ? "bg-brand-light/60" : ""}`}
                                        >
                                        <Avatar id={u.id} size={32} />
                                        <span className="flex-1 leading-tight">
                                            <span className="block text-sm font-bold text-navy">{u.name}</span>
                                            <span className="block text-xs text-ink-soft">{u.dept} {u.title}</span>
                                        </span>
                                        {todo > 0 && <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-white">{todo}</span>}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </div>
    );
}

const nav = [
    { href: "/demo/approval", label: "ホーム", icon: "M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
    { href: "/demo/approval/requests", label: "申請一覧", icon: "M4 5h16M4 12h16M4 19h10" },
    { href: "/demo/approval/requests/new", label: "新規申請", icon: "M12 5v14M5 12h14" },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const { reset, ready, requests, currentUserId } = useApproval();
    const todo = requests.filter((r) => isMyTurn(r, currentUserId)).length;

    const onReset = () => {
        if (!window.confirm("デモのデータを最初の状態に戻します。よろしいですか？")) return;
        reset();
        router.push("/demo/approval");
    };

    return (
        <div className="min-h-screen bg-paper">
            {/* デモであることの帯 */}
            <div className="bg-navy px-4 py-2 text-center text-xs text-white/90 sm:text-sm">
                <span className="mr-2 rounded bg-brand px-1.5 py-0.5 text-[11px] font-bold text-white">デモ</span>
                会社名・人名・金額はすべて架空です。操作した内容は、この端末のブラウザにだけ保存されます。
                <button type="button" onClick={onReset} className="ml-2 font-bold text-brand underline-offset-2 hover:underline">
                    最初の状態に戻す
                </button>
            </div>

            <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
                    <Link href="/demo/approval" className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3 8-8" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" /></svg>
                        </span>
                        <span className="leading-tight">
                            <span className="block text-[10px] font-bold text-ink-soft">{COMPANY_NAME}</span>
                            <span className="block font-extrabold text-navy">申請・稟議システム</span>
                        </span>
                    </Link>
                    <UserSwitcher />
                </div>
                {/* スマホ用のメニュー */}
                <nav className="flex border-t border-navy/5 md:hidden">
                    {nav.map((n) => (
                        <Link key={n.href} href={n.href} className={`flex-1 py-2.5 text-center text-xs font-bold ${pathname === n.href ? "border-b-2 border-brand text-brand" : "text-ink-muted"}`}>
                            {n.label}
                        </Link>
                    ))}
                </nav>
            </header>

            <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 md:px-6 md:py-8">
                <aside className="hidden w-52 flex-none md:block">
                    <nav className="sticky top-24 grid gap-1">
                        {nav.map((n) => {
                            const active = pathname === n.href;
                            return (
                                <Link
                                    key={n.href}
                                    href={n.href}
                                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${active ? "bg-white text-brand shadow-sm" : "text-ink-muted hover:bg-white/70 hover:text-navy"}`}
                                    >
                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={n.icon} /></svg>
                                    {n.label}
                                    {n.href === "/demo/approval" && todo > 0 && (
                                        <span className="ml-auto rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-bold text-white">{todo}</span>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </aside>
                <main className="min-w-0 flex-1">
                    {ready ? children : <div className="h-64 animate-pulse rounded-2xl bg-white" />}
                </main>
            </div>
        </div>
    );
}
