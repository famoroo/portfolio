import { toCsv } from "@/features/demo-kit/csv";

// ---------- サンプルCSV（毎回同じ内容になるように作る） ----------
function rand(seed: string) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    return ((h >>> 0) % 10000) / 10000;
}

/** 直近 n か月（古い順）の YYYY-MM */
export function recentMonths(n: number) {
    const t = new Date();
    return Array.from({ length: n }, (_, i) => {
        const d = new Date(t.getFullYear(), t.getMonth() - n + i, 1);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    });
}

export const PL_HEADER = ["日付", "部門", "科目", "金額"];
export const SHIP_HEADER = ["日付", "拠点", "大分類", "小分類", "ランク", "数量(t)"];

export const depts = ["本社", "第一工場", "第二工場", "運輸部"];
// 部門ごとの月の目安（円）
const plBase: Record<string, Record<string, number>> = {
    本社: { 売上高: 4200000, 売上原価: 900000, 人件費: 1800000, 運搬費: 120000, 減価償却費: 150000, 地代家賃: 380000, その他経費: 420000 },
    第一工場: { 売上高: 9800000, 売上原価: 4600000, 人件費: 2300000, 運搬費: 680000, 減価償却費: 820000, 地代家賃: 260000, その他経費: 510000 },
    第二工場: { 売上高: 7400000, 売上原価: 3900000, 人件費: 1900000, 運搬費: 540000, 減価償却費: 690000, 地代家賃: 210000, その他経費: 380000 },
    運輸部: { 売上高: 3600000, 売上原価: 600000, 人件費: 1500000, 運搬費: 950000, 減価償却費: 420000, 地代家賃: 90000, その他経費: 240000 },
};
export const plAccounts = ["売上高", "売上原価", "人件費", "運搬費", "減価償却費", "地代家賃", "その他経費"];

export function samplePl(): string {
    const rows: (string | number)[][] = [PL_HEADER];
    for (const m of recentMonths(6)) for (const d of depts) for (const a of plAccounts) {
        const v = plBase[d][a] * (0.88 + rand(`${m}${d}${a}`) * 0.24);
        rows.push([`${m}-25`, d, a, Math.round(v / 100) * 100]);
    }
    return toCsv(rows);
}

export const bigItems: Record<string, string[]> = {
    プラスチック類: ["PET", "PP・PE", "混合プラ"],
    金属類: ["鉄", "アルミ", "銅・真ちゅう"],
};
export const ranks = ["Aランク", "Bランク", "Cランク"];
export const shipSites = ["本社工場", "第二工場", "港倉庫"];

export function sampleShip(): string {
    const rows: (string | number)[][] = [SHIP_HEADER];
    for (const m of recentMonths(6)) for (const s of shipSites) for (const [big, smalls] of Object.entries(bigItems)) for (const small of smalls) for (const r of ranks) {
        const base = (big === "金属類" ? 22 : 15) * (s === "本社工場" ? 1.3 : s === "港倉庫" ? 0.7 : 1) * (r === "Aランク" ? 0.5 : r === "Bランク" ? 0.32 : 0.18);
        rows.push([`${m}-28`, s, big, small, r, Math.round(base * (0.8 + rand(`${m}${s}${small}${r}`) * 0.4) * 10) / 10]);
    }
    return toCsv(rows);
}

// ---------- 読み込みと集計 ----------
export type Kind = "pl" | "ship";

export type Parsed =
    | { kind: "pl"; rows: { month: string; dept: string; account: string; amount: number }[] }
    | { kind: "ship"; rows: { month: string; site: string; big: string; small: string; rank: string; qty: number }[] };

/** ヘッダーを見て種類を判断し、行を読み取る。読めなければエラー文 */
export function parse(data: string[][]): Parsed | string {
    if (!data.length) return "CSVが空です。";
    const head = data[0].map((v) => v.trim());
    const month = (v: string) => v.trim().replace(/\//g, "-").slice(0, 7);
    if (PL_HEADER.every((h, i) => head[i] === h)) {
        const rows = data.slice(1).map((r) => ({ month: month(r[0]), dept: r[1]?.trim(), account: r[2]?.trim(), amount: Number(String(r[3]).replace(/[,¥]/g, "")) }));
        const bad = rows.findIndex((r) => !/^\d{4}-\d{2}$/.test(r.month) || Number.isNaN(r.amount));
        if (bad >= 0) return `${bad + 2}行目の日付か金額が読み取れません。`;
        return { kind: "pl", rows };
    }
    if (SHIP_HEADER.every((h, i) => head[i] === h)) {
        const rows = data.slice(1).map((r) => ({ month: month(r[0]), site: r[1]?.trim(), big: r[2]?.trim(), small: r[3]?.trim(), rank: r[4]?.trim(), qty: Number(r[5]) }));
        const bad = rows.findIndex((r) => !/^\d{4}-\d{2}$/.test(r.month) || Number.isNaN(r.qty));
        if (bad >= 0) return `${bad + 2}行目の日付か数量が読み取れません。`;
        return { kind: "ship", rows };
    }
    return `1行目（見出し）が想定と違います。損益は「${PL_HEADER.join(",")}」、入出荷は「${SHIP_HEADER.join(",")}」の形にしてください。`;
}

export const monthLabel = (m: string) => `${Number(m.slice(5))}月`;
export const uniq = <T,>(a: T[]) => [...new Set(a)];

const COSTS = ["売上原価", "人件費", "運搬費", "減価償却費", "地代家賃", "その他経費"];

/** 部門別損益表（1か月分） */
export function plTable(rows: Extract<Parsed, { kind: "pl" }>["rows"], month: string) {
    const ds = uniq(rows.map((r) => r.dept));
    const v = (d: string | null, a: string) => rows.filter((r) => r.month === month && (d === null || r.dept === d) && r.account === a).reduce((s, r) => s + r.amount, 0);
    const cols = [...ds, null];
    const line = (label: string, f: (d: string | null) => number, strong = false) => ({ label, strong, values: cols.map(f) });
    return {
        cols: [...ds, "合計"],
        lines: [
            line("売上高", (d) => v(d, "売上高"), true),
            line("売上原価", (d) => v(d, "売上原価")),
            line("売上総利益", (d) => v(d, "売上高") - v(d, "売上原価"), true),
            ...COSTS.slice(1).map((a) => line(a, (d) => v(d, a))),
            line("営業利益", (d) => v(d, "売上高") - COSTS.reduce((s, a) => s + v(d, a), 0), true),
        ],
    };
}

/** 部門ごとの営業利益の月次推移 */
export function plTrend(rows: Extract<Parsed, { kind: "pl" }>["rows"]) {
    const ms = uniq(rows.map((r) => r.month)).sort();
    const ds = uniq(rows.map((r) => r.dept));
    const op = (m: string, d: string | null) => rows
        .filter((r) => r.month === m && (d === null || r.dept === d))
        .reduce((s, r) => s + (r.account === "売上高" ? r.amount : COSTS.includes(r.account) ? -r.amount : 0), 0);
    const sales = (m: string) => rows.filter((r) => r.month === m && r.account === "売上高").reduce((s, r) => s + r.amount, 0);
    return { months: ms, depts: ds, op, sales };
}

/** 品目別・拠点別の推移表とランク構成比 */
export function shipTables(rows: Extract<Parsed, { kind: "ship" }>["rows"], site: string) {
    const rs = site ? rows.filter((r) => r.site === site) : rows;
    const ms = uniq(rows.map((r) => r.month)).sort();
    const bigs = uniq(rs.map((r) => r.big));
    const q = (f: (r: (typeof rows)[number]) => boolean) => rs.filter(f).reduce((s, r) => s + r.qty, 0);
    const itemRows = bigs.flatMap((b) => [
        ...uniq(rs.filter((r) => r.big === b).map((r) => r.small)).map((sm) => ({ label: sm, group: b, sub: false, values: ms.map((m) => q((r) => r.month === m && r.small === sm)) })),
        { label: `${b} 計`, group: b, sub: true, values: ms.map((m) => q((r) => r.month === m && r.big === b)) },
    ]);
    const siteNames = uniq(rows.map((r) => r.site));
    const siteRows = siteNames.map((s) => ({ label: s, values: ms.map((m) => rows.filter((r) => r.site === s && r.month === m).reduce((a, r) => a + r.qty, 0)) }));
    const rankNames = uniq(rows.map((r) => r.rank)).sort();
    const share = siteNames.map((s) => ({ label: s, values: rankNames.map((rk) => rows.filter((r) => r.site === s && r.rank === rk).reduce((a, r) => a + r.qty, 0)) }));
    return { months: ms, itemRows, total: ms.map((m) => q((r) => r.month === m)), siteRows, rankNames, share };
}
