"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { buildRoute } from "./master";
import { createSeed } from "./seed";
import type { ApprovalRequest, HistoryEntry, RequestInput, Step, UserId } from "./types";

const STORAGE_KEY = "demo-approval-v1";

type State = {
    currentUserId: UserId;
    requests: ApprovalRequest[];
    seq: number;
};

type Store = State & {
    ready: boolean;
    switchUser: (id: UserId) => void;
    create: (input: RequestInput) => string;
    approve: (id: string, comment?: string) => void;
    sendBack: (id: string, comment: string) => void;
    reject: (id: string, comment: string) => void;
    withdraw: (id: string) => void;
    resubmit: (id: string, input: RequestInput, comment?: string) => void;
    addComment: (id: string, comment: string) => void;
    reset: () => void;
};

const StoreContext = createContext<Store | null>(null);

function initialState(): State {
    const seed = createSeed();
    return { currentUserId: "yamada", requests: seed.requests, seq: seed.seq };
}

function freshSteps(input: RequestInput): Step[] {
    return buildRoute(input.type, input.amount).map((r, i) => ({ ...r, status: i === 0 ? "current" : "waiting" }));
}

export function ApprovalProvider({ children }: { children: React.ReactNode }) {
    const [state, setState] = useState<State>(initialState);
    const [ready, setReady] = useState(false);

    // この端末のブラウザに保存した内容を読み込む
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            // サーバーではブラウザの保存内容が読めないため、表示後に一度だけ読み込む
            // eslint-disable-next-line react-hooks/set-state-in-effect
            if (saved) setState(JSON.parse(saved) as State);
        } catch {
            // 壊れていたら初期データのまま
        }
        setReady(true);
    }, []);

    useEffect(() => {
        if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state, ready]);

    const update = useCallback((id: string, fn: (r: ApprovalRequest, now: string, me: UserId) => ApprovalRequest) => {
        setState((s) => {
            const now = new Date().toISOString();
            return {
                ...s,
                requests: s.requests.map((r) => (r.id === id ? { ...fn(r, now, s.currentUserId), updatedAt: now } : r)),
            };
        });
    }, []);

    const log = (r: ApprovalRequest, entry: HistoryEntry) => [...r.history, entry];

    const store = useMemo<Store>(() => ({
        ...state,
        ready,
        switchUser: (id) => setState((s) => ({ ...s, currentUserId: id })),
        create: (input) => {
            const seq = state.seq + 1;
            const id = `r${seq}`;
            const now = new Date().toISOString();
            const req: ApprovalRequest = {
                id,
                no: `R-${new Date().getFullYear()}-${String(seq).padStart(4, "0")}`,
                ...input,
                applicantId: state.currentUserId,
                createdAt: now,
                updatedAt: now,
                status: "in_progress",
                steps: freshSteps(input),
                history: [{ at: now, userId: state.currentUserId, action: "submit" }],
            };
            setState((s) => ({ ...s, seq, requests: [req, ...s.requests] }));
            return id;
        },
        approve: (id, comment) => update(id, (r, now, me) => {
            const idx = r.steps.findIndex((st) => st.status === "current");
            const steps = r.steps.map((st, i) => {
                if (i === idx) return { ...st, status: "approved" as const, actedAt: now };
                if (i === idx + 1) return { ...st, status: "current" as const };
                return st;
            });
            const done = idx === r.steps.length - 1;
            return { ...r, steps, status: done ? "approved" : r.status, history: log(r, { at: now, userId: me, action: "approve", comment }) };
        }),
        sendBack: (id, comment) => update(id, (r, now, me) => ({
            ...r,
            status: "returned",
            steps: r.steps.map((st) =>
                st.status === "current" ? { ...st, status: "returned", actedAt: now } : st.status === "waiting" ? { ...st, status: "canceled" } : st),
            history: log(r, { at: now, userId: me, action: "return", comment }),
        })),
        reject: (id, comment) => update(id, (r, now, me) => ({
            ...r,
            status: "rejected",
            steps: r.steps.map((st) =>
                st.status === "current" ? { ...st, status: "rejected", actedAt: now } : st.status === "waiting" ? { ...st, status: "canceled" } : st),
            history: log(r, { at: now, userId: me, action: "reject", comment }),
        })),
        withdraw: (id) => update(id, (r, now, me) => ({
            ...r,
            status: "withdrawn",
            steps: r.steps.map((st) => (st.status === "current" || st.status === "waiting" ? { ...st, status: "canceled" } : st)),
            history: log(r, { at: now, userId: me, action: "withdraw" }),
        })),
        resubmit: (id, input, comment) => update(id, (r, now, me) => ({
            ...r,
            ...input,
            status: "in_progress",
            steps: freshSteps(input),
            history: log(r, { at: now, userId: me, action: "resubmit", comment }),
        })),
        addComment: (id, comment) => update(id, (r, now, me) => ({
            ...r,
            history: log(r, { at: now, userId: me, action: "comment", comment }),
        })),
        reset: () => setState(initialState()),
    }), [state, ready, update]);

    return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useApproval() {
    const s = useContext(StoreContext);
    if (!s) throw new Error("ApprovalProvider の中で使ってください");
    return s;
}

// 今の自分が対応すべきか
export function isMyTurn(r: ApprovalRequest, me: UserId) {
    return r.status === "in_progress" && r.steps.some((s) => s.status === "current" && s.approverId === me);
}
