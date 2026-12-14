"use client";

import { createContext, useContext, useMemo } from "react";

import { dateKey } from "@/features/demo-kit/format";
import { usePersisted } from "@/features/demo-kit/usePersisted";
import { createSeed, docTypes, docStatus, type DocStatus, type Hire, type ViewerId } from "./data";

type State = ReturnType<typeof createSeed>;
type Store = State & {
    ready: boolean;
    reset: () => void;
    switchViewer: (id: ViewerId) => void;
    setDoc: (hireId: string, type: string, status: DocStatus, note?: string) => void;
};

const Ctx = createContext<Store | null>(null);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
    const { state, setState, ready, reset } = usePersisted<State>("demo-onboarding-v1", createSeed);
    const store = useMemo<Store>(() => ({
        ...state,
        ready,
        reset,
        switchViewer: (viewer) => setState((s) => ({ ...s, viewer })),
        setDoc: (hireId, type, status, note) => setState((s) => ({
            ...s,
            hires: s.hires.map((h): Hire => {
                if (h.id !== hireId) return h;
                const t = docTypes.find((x) => x.id === type)!;
                return {
                    ...h,
                    docs: h.docs.map((d) => (d.type === type ? { ...d, status, note, value: t.sensitive && status !== "none" ? (d.value ?? t.sample) : d.value } : d)),
                    logs: [...h.logs, { at: dateKey(new Date()), text: `${t.name}：${docStatus[status].label}${note ? `（${note}）` : ""}` }],
                };
            }),
        })),
    }), [state, setState, ready, reset]);
    return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useOnboarding() {
    const s = useContext(Ctx);
    if (!s) throw new Error("OnboardingProvider の中で使ってください");
    return s;
}
