"use client";

import { createContext, useContext, useMemo } from "react";

import { usePersisted } from "@/features/demo-kit/usePersisted";
import { createSeed, type Case, type Stage, type UserId } from "./data";

type State = ReturnType<typeof createSeed>;

type Store = State & {
    ready: boolean;
    reset: () => void;
    switchUser: (id: UserId) => void;
    receive: (input: Pick<Case, "customer" | "contact" | "category" | "content">) => string;
    advance: (id: string, next: Stage, patch: Partial<Case>, text: string) => void;
    note: (id: string, text: string) => void;
    markRead: (id: string) => void;
};

const Ctx = createContext<Store | null>(null);

export function InquiryProvider({ children }: { children: React.ReactNode }) {
    const { state, setState, ready, reset } = usePersisted<State>("demo-inquiry-v1", createSeed);

    const store = useMemo<Store>(() => {
        const update = (id: string, fn: (c: Case, now: string) => Case) => setState((s) => {
            const now = new Date().toISOString();
            return { ...s, cases: s.cases.map((c) => (c.id === id ? { ...fn(c, now), updatedAt: now } : c)) };
        });
        return {
            ...state,
            ready,
            reset,
            switchUser: (me) => setState((s) => ({ ...s, me })),
            receive: (input) => {
                const n = state.seq + 1;
                const now = new Date().toISOString();
                const c: Case = {
                    ...input, id: `q${n}`, no: `Q-${String(n).padStart(4, "0")}`, stage: "received", assignee: state.me,
                    createdAt: now, updatedAt: now, unread: false, logs: [{ at: now, by: state.me, text: "問い合わせを受付" }],
                };
                setState((s) => ({ ...s, cases: [c, ...s.cases], seq: n }));
                return c.id;
            },
            advance: (id, next, patch, text) => update(id, (c, now) => ({
                ...c, ...patch, stage: next,
                // 担当が変わったら、新しい担当者に「お知らせ」を出す
                unread: !!patch.assignee && patch.assignee !== state.me,
                logs: [...c.logs, { at: now, by: state.me, text }],
            })),
            note: (id, text) => update(id, (c, now) => ({ ...c, logs: [...c.logs, { at: now, by: state.me, text }] })),
            markRead: (id) => setState((s) => ({ ...s, cases: s.cases.map((c) => (c.id === id ? { ...c, unread: false } : c)) })),
        };
    }, [state, setState, ready, reset]);

    return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useInquiry() {
    const s = useContext(Ctx);
    if (!s) throw new Error("InquiryProvider の中で使ってください");
    return s;
}

/** 自分が対応する番の案件（完了・失注は除く） */
export const isMine = (c: Case, me: UserId) => c.assignee === me && c.stage !== "done" && c.stage !== "lost";
