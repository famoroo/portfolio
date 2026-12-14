import { daysFromToday } from "@/features/demo-kit/format";
import type { Person } from "@/features/demo-kit/DemoShell";
import type { Tone } from "@/features/demo-kit/ui";

export type DocStatus = "none" | "submitted" | "ok" | "redo";
export const docStatus: Record<DocStatus, { label: string; tone: Tone }> = {
    none: { label: "未提出", tone: "red" },
    submitted: { label: "確認待ち", tone: "amber" },
    ok: { label: "確認済み", tone: "green" },
    redo: { label: "再提出依頼中", tone: "red" },
};

export const docTypes: { id: string; name: string; sensitive: boolean; sample?: string }[] = [
    { id: "pledge", name: "入社誓約書", sensitive: false },
    { id: "contract", name: "雇用契約書", sensitive: false },
    { id: "guarantor", name: "身元保証書", sensitive: false },
    { id: "bank", name: "給与振込口座届", sensitive: true, sample: "さくら銀行 中央支店 普通 1234567" },
    { id: "pension", name: "基礎年金番号の届出", sensitive: true, sample: "1234-567890" },
    { id: "dependents", name: "扶養控除等申告書", sensitive: true, sample: "扶養親族 1名（配偶者）" },
    { id: "commute", name: "通勤経路届", sensitive: false },
    { id: "health", name: "健康診断書", sensitive: true, sample: "2026年11月受診・所見なし" },
];

export type ViewerId = "nishimura" | "suzuki";
export const viewers: (Person & { id: ViewerId; hr: boolean; dept?: string })[] = [
    { id: "nishimura", name: "西村 早苗", sub: "人事部（すべて見られます）", color: "#0E8667", hr: true },
    { id: "suzuki", name: "鈴木 一郎", sub: "営業部 部長（個人情報は見られません）", color: "#257de0", hr: false, dept: "営業部" },
];

export type Doc = { type: string; status: DocStatus; note?: string; value?: string };
export type Log = { at: string; text: string };

export type Hire = {
    id: string;
    name: string;
    kana: string;
    dept: string;
    position: string;
    joinDate: string;
    docs: Doc[];
    logs: Log[];
};

type SeedRow = [string, string, string, string, number, DocStatus[], string?];

export function createSeed(): { hires: Hire[]; viewer: ViewerId } {
    const rows: SeedRow[] = [
        ["青木 陽菜", "あおき ひな", "営業部", "営業職", 4, ["ok", "ok", "submitted", "ok", "none", "submitted", "ok", "none"]],
        ["森田 大輔", "もりた だいすけ", "業務部", "ドライバー", 11, ["ok", "submitted", "none", "redo", "none", "none", "submitted", "none"], "口座番号の桁が足りないため"],
        ["石井 さくら", "いしい さくら", "経理部", "経理事務", 18, ["submitted", "none", "none", "none", "none", "none", "none", "none"]],
        ["岡本 拓海", "おかもと たくみ", "営業部", "営業職", -6, ["ok", "ok", "ok", "ok", "ok", "ok", "ok", "redo"], "受診日が3か月以上前のため、再受診をお願いします"],
        ["藤井 美月", "ふじい みづき", "業務部", "工場オペレーター", -20, ["ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok"]],
    ];
    const hires = rows.map(([name, kana, dept, position, d, sts, redoNote], i): Hire => ({
        id: `h${i + 1}`,
        name, kana, dept, position,
        joinDate: daysFromToday(d),
        docs: docTypes.map((t, j) => ({
            type: t.id,
            status: sts[j],
            note: sts[j] === "redo" ? redoNote : undefined,
            value: t.sensitive && sts[j] !== "none" ? t.sample : undefined,
        })),
        logs: [{ at: daysFromToday(Math.min(d, 0) - 21), text: "入社予定者として登録" }],
    }));
    return { hires, viewer: "nishimura" };
}

export const progress = (h: Hire) => h.docs.filter((d) => d.status === "ok").length / h.docs.length;
export const pending = (h: Hire) => h.docs.filter((d) => d.status === "none" || d.status === "redo");
