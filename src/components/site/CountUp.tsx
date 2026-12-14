"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// 画面に入ったら、0 から数字を数え上げる（「約30」のような接頭辞も残す）
export default function CountUp({ value, className }: { value: string; className?: string }) {
    const match = value.match(/^(\D*)(\d+)$/);
    const prefix = match?.[1] ?? "";
    const target = match ? Number(match[2]) : 0;
    const countable = match !== null;

    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
    const reduce = useReducedMotion();
    const [n, setN] = useState(reduce || !countable ? target : 0);

    useEffect(() => {
        if (!inView || reduce || !countable) return;
        const controls = animate(0, target, {
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (v) => setN(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, reduce, countable, target]);

    if (!countable) return <span className={className}>{value}</span>;
    return <span ref={ref} className={className}>{prefix}{n}</span>;
}
