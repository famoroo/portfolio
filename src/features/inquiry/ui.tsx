import Link from "next/link";

import { Avatar } from "@/features/demo-kit/DemoShell";
import { mdhm, yen } from "@/features/demo-kit/format";
import { personOf, type Case, type UserId } from "./data";

export function CaseCard({ c, me }: { c: Case; me: UserId }) {
    const p = personOf(c.assignee);
    const mine = c.assignee === me && c.stage !== "done" && c.stage !== "lost";
    return (
        <Link
            href={`/demo/inquiry/${c.id}`}
            className={`animate-pop-in block rounded-xl bg-white p-3.5 shadow-[0_4px_14px_rgba(30,50,80,.07)] ring-1 transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(30,50,80,.12)] ${mine ? "ring-2 ring-amber-300" : "ring-navy/5"}`}
            >
            <div className="flex items-center justify-between gap-2 text-[11px] text-ink-soft">
                <span>{c.no}</span>
                {c.unread && c.assignee === me && <span className="rounded-full bg-amber-400 px-2 py-0.5 font-bold text-white">新着</span>}
            </div>
            <p className="mt-1 text-sm font-extrabold leading-snug text-navy">{c.customer}</p>
            <p className="mt-0.5 text-xs text-ink-muted">{c.category}</p>
            <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-1.5 text-ink-muted"><Avatar name={p.name} color={p.color} size={20} />{p.name.split(" ")[0]}</span>
                <span className="font-bold text-navy">{c.amount ? yen(c.amount) : mdhm(c.updatedAt)}</span>
            </div>
        </Link>
    );
}
