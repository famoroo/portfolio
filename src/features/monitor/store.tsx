"use client";

import { createContext, useCallback, useContext, useMemo } from "react";

import { usePersisted } from "@/features/demo-kit/usePersisted";
import { generated, viewers, type Daily, type Site, type ViewerId } from "./data";

type State = { viewer: ViewerId; entries: Record<string, Daily> };
const init = (): State => ({ viewer: "takahashi", entries: {} });

type Store = {
    ready: boolean;
    reset: () => void;
    viewer: (typeof viewers)[number];
    switchViewer: (id: ViewerId) => void;
    /** 入力があればそれを、なければ自動で作った数字を返す */
    get: (date: string, site: Site) => Daily;
    isEntered: (date: string, site: Site) => boolean;
    save: (date: string, site: Site, d: Daily) => void;
};

const Ctx = createContext<Store | null>(null);

export function MonitorProvider({ children }: { children: React.ReactNode }) {
    const { state, setState, ready, reset } = usePersisted<State>("demo-monitor-v1", init);
    const get = useCallback((date: string, site: Site) => state.entries[`${date}|${site}`] ?? generated(date, site), [state.entries]);
    const store = useMemo<Store>(() => ({
        ready,
        reset,
        viewer: viewers.find((v) => v.id === state.viewer)!,
        switchViewer: (viewer) => setState((s) => ({ ...s, viewer })),
        get,
        isEntered: (date, site) => `${date}|${site}` in state.entries,
        save: (date, site, d) => setState((s) => ({ ...s, entries: { ...s.entries, [`${date}|${site}`]: d } })),
    }), [state, setState, ready, reset, get]);
    return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useMonitor() {
    const s = useContext(Ctx);
    if (!s) throw new Error("MonitorProvider の中で使ってください");
    return s;
}
