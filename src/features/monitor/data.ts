import { dateKey } from "@/features/demo-kit/format";
import type { Person } from "@/features/demo-kit/DemoShell";

export const sites = ["本社工場", "第二工場", "港倉庫"] as const;
export type Site = (typeof sites)[number];
export const items = ["廃プラスチック", "金属くず", "紙くず", "木くず"] as const;
export type Item = (typeof items)[number];
export const machines: Record<Site, string[]> = {
    本社工場: ["破砕機", "選別ライン"],
    第二工場: ["圧縮梱包機", "破砕機"],
    港倉庫: ["フォークリフト", "トラックスケール"],
};

export type ViewerId = "takahashi" | "nakamura";
export const viewers: (Person & { id: ViewerId; sites: Site[] })[] = [
    { id: "takahashi", name: "高橋 美咲", sub: "経営企画部（全拠点）", color: "#0E8667", sites: [...sites] },
    { id: "nakamura", name: "中村 健", sub: "港倉庫（自拠点のみ）", color: "#c2410c", sites: ["港倉庫"] },
];

/** 1日・1拠点の入力 */
export type Daily = {
    inbound: Record<Item, number>; // 入荷量（t）
    outbound: Record<Item, number>; // 出荷量（t）
    hours: Record<string, number>; // 設備の稼働時間
    stop?: string; // 停止の理由
};

// 日付と拠点から、毎回同じ「それらしい」数字を作る（デモ用）
function rand(seed: string) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    return ((h >>> 0) % 10000) / 10000;
}

const base: Record<Site, Record<Item, number>> = {
    本社工場: { 廃プラスチック: 18, 金属くず: 9, 紙くず: 6, 木くず: 4 },
    第二工場: { 廃プラスチック: 11, 金属くず: 14, 紙くず: 3, 木くず: 7 },
    港倉庫: { 廃プラスチック: 7, 金属くず: 5, 紙くず: 9, 木くず: 2 },
};

const round1 = (n: number) => Math.round(n * 10) / 10;

export function generated(date: string, site: Site): Daily {
    const d = new Date(`${date}T00:00:00`);
    const dow = d.getDay();
    const closed = dow === 0; // 日曜は休み
    const weekly = dow === 6 ? 0.5 : 1;
    const season = 1 + 0.12 * Math.sin((d.getMonth() + d.getDate() / 31) / 1.9);
    const inbound = {} as Record<Item, number>;
    const outbound = {} as Record<Item, number>;
    for (const it of items) {
        const v = closed ? 0 : base[site][it] * weekly * season * (0.75 + rand(`${date}${site}${it}`) * 0.5);
        inbound[it] = round1(v);
        outbound[it] = round1(v * (0.85 + rand(`${date}${site}${it}o`) * 0.25));
    }
    const hours: Record<string, number> = {};
    const broken = !closed && rand(`${date}${site}stop`) < 0.05;
    machines[site].forEach((m, i) => {
        hours[m] = closed ? 0 : broken && i === 0 ? 3 : dow === 6 ? 4 : 7 + Math.round(rand(`${date}${site}${m}`) * 2);
    });
    return { inbound, outbound, hours, stop: broken ? `${machines[site][0]}の点検・修理` : undefined };
}

export const PLANNED_HOURS = (date: string) => {
    const dow = new Date(`${date}T00:00:00`).getDay();
    return dow === 0 ? 0 : dow === 6 ? 4 : 8;
};

/** 今日から過去 n 日の日付（古い順） */
export function pastDays(n: number): string[] {
    return Array.from({ length: n }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (n - 1 - i));
        return dateKey(d);
    });
}

export const sum = (r: Record<string, number>) => Object.values(r).reduce((a, b) => a + b, 0);
