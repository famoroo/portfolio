"use client";

import { createContext, useContext, useMemo } from "react";

import { dateKey } from "@/features/demo-kit/format";
import { usePersisted } from "@/features/demo-kit/usePersisted";
import { createSeed, type Contract, type ContractInput } from "./data";

type State = ReturnType<typeof createSeed>;

type Store = {
    contracts: Contract[];
    ready: boolean;
    reset: () => void;
    create: (input: ContractInput) => string;
    importMany: (inputs: ContractInput[]) => number;
    renew: (id: string, months: number, note?: string) => void;
    addRevision: (id: string, note: string) => void;
    cancel: (id: string) => void;
    attach: (id: string, names: string[]) => void;
};

const Ctx = createContext<Store | null>(null);

const today = () => dateKey(new Date());
const no = (n: number) => `K-2026-${String(n).padStart(3, "0")}`;

export function ContractProvider({ children }: { children: React.ReactNode }) {
    const { state, setState, ready, reset } = usePersisted<State>("demo-contract-v1", createSeed);

    const store = useMemo<Store>(() => {
        const update = (id: string, fn: (c: Contract) => Contract) =>
            setState((s) => ({ ...s, contracts: s.contracts.map((c) => (c.id === id ? fn(c) : c)) }));

        return {
            contracts: state.contracts,
            ready,
            reset,
            create: (input) => {
                const n = state.seq + 1;
                const c: Contract = { ...input, id: `c${n}`, no: no(n), canceled: false, revisions: [{ at: today(), note: "新規契約" }] };
                setState((s) => ({ contracts: [c, ...s.contracts], seq: n }));
                return c.id;
            },
            importMany: (inputs) => {
                setState((s) => {
                    const added = inputs.map((input, i): Contract => ({
                        ...input,
                        id: `c${s.seq + i + 1}`,
                        no: no(s.seq + i + 1),
                        canceled: false,
                        revisions: [{ at: today(), note: "CSVから取り込み" }],
                    }));
                    return { contracts: [...added, ...s.contracts], seq: s.seq + inputs.length };
                });
                return inputs.length;
            },
            renew: (id, months, note) => update(id, (c) => {
                const d = new Date(`${c.end}T00:00:00`);
                d.setMonth(d.getMonth() + months);
                return { ...c, end: dateKey(d), revisions: [...c.revisions, { at: today(), note: `${months}か月更新${note ? `（${note}）` : ""}` }] };
            }),
            addRevision: (id, note) => update(id, (c) => ({ ...c, revisions: [...c.revisions, { at: today(), note }] })),
            cancel: (id) => update(id, (c) => ({ ...c, canceled: true, revisions: [...c.revisions, { at: today(), note: "解約" }] })),
            attach: (id, names) => update(id, (c) => ({ ...c, files: [...c.files, ...names] })),
        };
    }, [state, setState, ready, reset]);

    return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useContracts() {
    const s = useContext(Ctx);
    if (!s) throw new Error("ContractProvider の中で使ってください");
    return s;
}
