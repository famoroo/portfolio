"use client";

import { useRef, useState } from "react";

import { num } from "./format";

/** 系列の色（色覚の違いがあっても見分けやすい順。検証済み） */
export const SERIES = ["#257de0", "#f47230", "#00b894"] as const;
/** 1系列だけのときの色 */
export const SINGLE = "#1E3250";

export type Series = { name: string; color: string; values: number[] };

const W = 640;
const H = 260;
const PAD = { top: 16, right: 16, bottom: 30, left: 52 };

/** 目盛りを4等分したときに、きりのいい数字になる最大値 */
function niceMax(v: number) {
    if (v <= 0) return 4;
    const raw = v / 4;
    const p = 10 ** Math.floor(Math.log10(raw));
    const n = raw / p;
    const step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
    return Math.max(step, p >= 1 ? Math.ceil(step) : step) * 4;
}

function short(v: number) {
    if (Math.abs(v) >= 1e8) return `${num(v / 1e8, 1)}億`;
    if (Math.abs(v) >= 1e4) return `${num(v / 1e4, Math.abs(v) >= 1e5 ? 0 : 1)}万`;
    return num(v, Number.isInteger(v) ? 0 : 1);
}

export function Legend({ series }: { series: { name: string; color: string }[] }) {
    if (series.length < 2) return null;
    return (
        <ul className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
            {series.map((s) => (
                <li key={s.name} className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />
                    {s.name}
                </li>
            ))}
        </ul>
    );
}

/** x は viewBox 上の位置。端では枠からはみ出さないように寄せる */
function Tooltip({ x, title, rows, unit }: { x: number; title: string; rows: { name: string; color: string; value: number }[]; unit: string }) {
    const left = `clamp(72px, ${(x / W) * 100}%, calc(100% - 72px))`;
    return (
        <div className="pointer-events-none absolute top-2 z-10 -translate-x-1/2 rounded-lg bg-navy px-3 py-2 text-xs text-white shadow-lg" style={{ left }}>
            <p className="mb-1 font-bold">{title}</p>
            {rows.map((r) => (
                <p key={r.name} className="flex items-center gap-1.5 whitespace-nowrap">
                    <span className="h-2 w-2 rounded-sm" style={{ background: r.color }} />
                    {rows.length > 1 && <span className="text-white/75">{r.name}</span>}
                    <b className="ml-auto pl-2">{num(r.value)}{unit}</b>
                </p>
            ))}
        </div>
    );
}

function Grid({ max }: { max: number }) {
    const ticks = [0, 0.25, 0.5, 0.75, 1];
    const ih = H - PAD.top - PAD.bottom;
    return (
        <g>
            {ticks.map((t) => {
                const y = PAD.top + ih * (1 - t);
                return (
                    <g key={t}>
                        <line x1={PAD.left} x2={W - PAD.right} y1={y} y2={y} stroke="#1E3250" strokeOpacity={t === 0 ? 0.25 : 0.07} />
                        <text x={PAD.left - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#6B7C93">{short(max * t)}</text>
                    </g>
                );
            })}
        </g>
    );
}

/** 推移を見る折れ線グラフ（なぞると値が出ます） */
export function LineChart({ labels, series, unit = "" }: { labels: string[]; series: Series[]; unit?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [hover, setHover] = useState<number | null>(null);
    const max = niceMax(Math.max(...series.flatMap((s) => s.values), 0));
    const iw = W - PAD.left - PAD.right;
    const ih = H - PAD.top - PAD.bottom;
    const x = (i: number) => PAD.left + (labels.length === 1 ? iw / 2 : (iw * i) / (labels.length - 1));
    const y = (v: number) => PAD.top + ih * (1 - v / max);
    const every = Math.ceil(labels.length / 8);

    const onMove = (e: React.PointerEvent) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const px = ((e.clientX - r.left) / r.width) * W;
        const i = Math.round(((px - PAD.left) / iw) * (labels.length - 1));
        setHover(Math.max(0, Math.min(labels.length - 1, i)));
    };

    return (
        <div>
            <Legend series={series} />
            <div ref={ref} className="relative" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
                <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full touch-pan-y" role="img" aria-label={`${series.map((s) => s.name).join("・")}の推移`}>
                    <Grid max={max} />
                    {labels.map((l, i) => (labels.length - 1 - i) % every === 0 && (
                        <text key={l} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#6B7C93">{l}</text>
                    ))}
                    {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={H - PAD.bottom} stroke="#1E3250" strokeOpacity="0.3" strokeDasharray="3 3" />}
                    {series.map((s) => (
                        <g key={s.name}>
                            <polyline fill="none" stroke={s.color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")} />
                            {hover !== null && <circle cx={x(hover)} cy={y(s.values[hover])} r="4.5" fill={s.color} stroke="#fff" strokeWidth="2" />}
                        </g>
                    ))}
                </svg>
                {hover !== null && (
                    <Tooltip
                        x={x(hover)}
                        title={labels[hover]}
                        unit={unit}
                        rows={series.map((s) => ({ name: s.name, color: s.color, value: s.values[hover] }))}
                        />
                )}
            </div>
        </div>
    );
}

/** 比べる棒グラフ（系列が複数なら横に並べます） */
export function BarChart({ labels, series, unit = "" }: { labels: string[]; series: Series[]; unit?: string }) {
    const [hover, setHover] = useState<number | null>(null);
    const max = niceMax(Math.max(...series.flatMap((s) => s.values), 0));
    const iw = W - PAD.left - PAD.right;
    const ih = H - PAD.top - PAD.bottom;
    const band = iw / labels.length;
    const groupW = Math.min(band * 0.7, 26 * series.length + 2 * (series.length - 1));
    const barW = (groupW - 2 * (series.length - 1)) / series.length;
    const every = Math.ceil(labels.length / 10);

    return (
        <div>
            <Legend series={series} />
            <div className="relative" onPointerLeave={() => setHover(null)}>
                <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={`${series.map((s) => s.name).join("・")}の比較`}>
                    <Grid max={max} />
                    {labels.map((l, i) => {
                        const gx = PAD.left + band * i + (band - groupW) / 2;
                        return (
                            <g key={l} onPointerEnter={() => setHover(i)}>
                                <rect x={PAD.left + band * i} y={PAD.top} width={band} height={ih} fill={hover === i ? "#1E3250" : "transparent"} fillOpacity={0.04} />
                                {series.map((s, si) => {
                                    const h = (ih * Math.max(s.values[i], 0)) / max;
                                    const bx = gx + si * (barW + 2);
                                    const by = PAD.top + ih - h;
                                    const r = Math.min(4, barW / 2, h);
                                    return (
                                        <path
                                            key={s.name}
                                            d={`M${bx},${by + h} V${by + r} Q${bx},${by} ${bx + r},${by} H${bx + barW - r} Q${bx + barW},${by} ${bx + barW},${by + r} V${by + h} Z`}
                                            fill={s.color}
                                            />
                                    );
                                })}
                                {(i % every === 0) && <text x={PAD.left + band * i + band / 2} y={H - 8} textAnchor="middle" fontSize="11" fill="#6B7C93">{l}</text>}
                            </g>
                        );
                    })}
                </svg>
                {hover !== null && (
                    <Tooltip
                        x={PAD.left + band * hover + band / 2}
                        title={labels[hover]}
                        unit={unit}
                        rows={series.map((s) => ({ name: s.name, color: s.color, value: s.values[hover] }))}
                        />
                )}
            </div>
        </div>
    );
}

/** 構成比を見る横向きの帯グラフ（1行＝1つの合計100%） */
export function ShareBars({ rows, parts }: { rows: { label: string; values: number[] }[]; parts: { name: string; color: string }[] }) {
    return (
        <div>
            <Legend series={parts} />
            <ul className="grid gap-3">
                {rows.map((r) => {
                    const total = r.values.reduce((a, b) => a + b, 0) || 1;
                    return (
                        <li key={r.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3 text-sm">
                            <span className="truncate font-bold text-navy">{r.label}</span>
                            <span className="flex h-6 gap-[2px] overflow-hidden rounded-md">
                                {r.values.map((v, i) => {
                                    const pct = (v / total) * 100;
                                    return pct > 0 && (
                                        <span
                                            key={parts[i].name}
                                            style={{ width: `${pct}%`, background: parts[i].color }}
                                            title={`${r.label}・${parts[i].name}：${num(pct, 1)}%`}
                                            />
                                    );
                                })}
                            </span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
