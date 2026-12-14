"use client";

import { viewers } from "./data";
import { useOnboarding } from "./store";

export function useViewer() {
    const { viewer } = useOnboarding();
    return viewers.find((v) => v.id === viewer)!;
}

/** 人事部はすべて、部長は自分の部署の人だけ見られる */
export function useVisibleHires() {
    const { hires } = useOnboarding();
    const v = useViewer();
    return v.hr ? hires : hires.filter((h) => h.dept === v.dept);
}

export function Progress({ value }: { value: number }) {
    return (
        <div className="flex items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-navy/5">
                <div className={`h-full rounded-full transition-all duration-500 ${value === 1 ? "bg-brand" : "bg-amber-400"}`} style={{ width: `${value * 100}%` }} />
            </div>
            <span className="w-10 text-right text-xs font-bold text-ink-muted">{Math.round(value * 100)}%</span>
        </div>
    );
}

export function Locked() {
    return <span className="inline-flex items-center gap-1 rounded-md bg-navy/5 px-2 py-0.5 text-xs font-bold text-ink-soft">🔒 人事部のみ閲覧できます</span>;
}
