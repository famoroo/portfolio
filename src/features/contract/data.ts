import { daysFromToday, daysLeft } from "@/features/demo-kit/format";
import type { Tone } from "@/features/demo-kit/ui";

export type Kind = "collect" | "dispose";
export const kindLabels: Record<Kind, string> = { collect: "収集運搬", dispose: "処分" };

export const partners = [
    "株式会社グリーン運輸",
    "東和クリーン工業株式会社",
    "有限会社みどり環境",
    "株式会社サンエコ",
    "北斗リサイクル株式会社",
    "株式会社アオバ処理センター",
];
export const itemList = ["廃プラスチック類", "金属くず", "がれき類", "木くず", "汚泥", "紙くず", "ガラス・陶磁器くず"];
export const siteList = ["本社工場", "第二工場", "東営業所", "港倉庫"];

export type Revision = { at: string; note: string };

export type Contract = {
    id: string;
    no: string;
    partner: string;
    kind: Kind;
    items: string[];
    sites: string[];
    start: string; // YYYY-MM-DD
    end: string;
    autoRenew: boolean;
    price: string;
    files: string[];
    canceled: boolean;
    revisions: Revision[];
};

export type ContractInput = Omit<Contract, "id" | "no" | "canceled" | "revisions">;

/** 期限が近いとみなす日数 */
export const ALERT_DAYS = 60;

export type Status = "active" | "soon" | "expired" | "canceled";
export const statusInfo: Record<Status, { label: string; tone: Tone }> = {
    active: { label: "有効", tone: "green" },
    soon: { label: "期限間近", tone: "amber" },
    expired: { label: "期限切れ", tone: "red" },
    canceled: { label: "解約済み", tone: "gray" },
};

export function statusOf(c: Contract): Status {
    if (c.canceled) return "canceled";
    const left = daysLeft(c.end);
    if (left < 0) return "expired";
    if (left <= ALERT_DAYS) return "soon";
    return "active";
}

/** 契約書のひな形（新規作成のときに選ぶと、よく使う内容が入ります） */
export const templates: { name: string; input: Partial<ContractInput> }[] = [
    { name: "収集運搬（標準・1年・自動更新）", input: { kind: "collect", autoRenew: true, price: "¥18,000 / 4tトラック1台" } },
    { name: "処分（標準・1年・自動更新）", input: { kind: "dispose", autoRenew: true, price: "¥32,000 / t" } },
    { name: "スポット（単発・自動更新なし）", input: { kind: "collect", autoRenew: false, price: "都度見積り" } },
];

type SeedRow = [string, Kind, string[], string[], number, number, boolean, string, string[], Revision[]?];

export function createSeed(): { contracts: Contract[]; seq: number } {
    const rows: SeedRow[] = [
        [partners[0], "collect", ["廃プラスチック類", "紙くず"], ["本社工場", "第二工場"], -320, 45, true, "¥18,000 / 4tトラック1台", ["収集運搬委託契約書_グリーン運輸.pdf"]],
        [partners[1], "dispose", ["廃プラスチック類", "木くず"], ["本社工場"], -350, 15, false, "¥32,000 / t", ["処分委託契約書_東和クリーン.pdf", "許可証_東和クリーン.pdf"]],
        [partners[2], "collect", ["がれき類", "ガラス・陶磁器くず"], ["東営業所"], -400, -12, false, "¥22,000 / 4tトラック1台", ["収集運搬委託契約書_みどり環境.pdf"]],
        [partners[3], "dispose", ["金属くず"], ["第二工場", "港倉庫"], -200, 165, true, "¥8,500 / t", ["処分委託契約書_サンエコ.pdf"]],
        [partners[4], "dispose", ["汚泥"], ["本社工場"], -100, 265, true, "¥41,000 / t", []],
        [partners[5], "collect", ["木くず", "紙くず", "廃プラスチック類"], ["港倉庫", "東営業所"], -60, 305, true, "¥16,500 / 2tトラック1台", ["収集運搬委託契約書_アオバ.pdf"]],
        [partners[0], "dispose", ["紙くず"], ["本社工場"], -280, 38, true, "¥12,000 / t", ["処分委託契約書_グリーン運輸.pdf"]],
        [partners[3], "collect", ["金属くず"], ["第二工場"], -500, 230, true, "¥15,000 / 4tトラック1台", ["収集運搬委託契約書_サンエコ.pdf"], [{ at: daysFromToday(-135), note: "1年更新（単価は据え置き）" }]],
    ];
    const contracts = rows.map(([partner, kind, items, sites, s, e, autoRenew, price, files, revs], i): Contract => ({
        id: `c${i + 1}`,
        no: `K-2026-${String(i + 1).padStart(3, "0")}`,
        partner, kind, items, sites,
        start: daysFromToday(s),
        end: daysFromToday(e),
        autoRenew, price, files,
        canceled: false,
        revisions: [{ at: daysFromToday(s), note: "新規契約" }, ...(revs ?? [])],
    }));
    return { contracts, seq: contracts.length };
}

/** CSV の列（出力と取り込みで共通） */
export const csvHeader = ["契約番号", "取引先", "契約区分", "品目", "現場", "開始日", "終了日", "自動更新", "単価"];
export const csvSample = [
    csvHeader,
    ["", "株式会社ミナト環境", "収集運搬", "廃プラスチック類/木くず", "港倉庫", "2026-04-01", "2027-03-31", "あり", "¥17,000 / 4tトラック1台"],
    ["", "株式会社ミナト環境", "処分", "廃プラスチック類", "港倉庫", "2026-04-01", "2027-03-31", "あり", "¥30,000 / t"],
];
