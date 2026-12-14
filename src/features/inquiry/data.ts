import { daysFromToday } from "@/features/demo-kit/format";
import type { Person } from "@/features/demo-kit/DemoShell";

export type Stage = "received" | "sales" | "contracted" | "arranged" | "done" | "lost";
export const stages: { id: Exclude<Stage, "lost">; label: string; who: string }[] = [
    { id: "received", label: "受付", who: "現場" },
    { id: "sales", label: "営業対応", who: "営業" },
    { id: "contracted", label: "契約", who: "営業" },
    { id: "arranged", label: "段取り", who: "業務" },
    { id: "done", label: "完了", who: "" },
];
export const stageLabel = (s: Stage) => (s === "lost" ? "失注" : stages.find((x) => x.id === s)!.label);

export const categories = ["産業廃棄物の回収", "解体工事", "遺品整理", "機密文書の処理", "金属の買取"];

export type UserId = "nakamura" | "kobayashi" | "kato" | "matsumoto";
export const people: (Person & { id: UserId; role: "site" | "sales" | "ops" })[] = [
    { id: "nakamura", name: "中村 健", sub: "港倉庫（現場）", color: "#0E8667", role: "site" },
    { id: "kobayashi", name: "小林 由美", sub: "営業部", color: "#257de0", role: "sales" },
    { id: "kato", name: "加藤 翔", sub: "営業部", color: "#6a4ce2", role: "sales" },
    { id: "matsumoto", name: "松本 亮", sub: "業務部（段取り）", color: "#c2410c", role: "ops" },
];
export const personOf = (id: UserId) => people.find((p) => p.id === id)!;

export type Log = { at: string; by: UserId; text: string };

export type Case = {
    id: string;
    no: string;
    customer: string;
    contact: string;
    category: string;
    content: string;
    stage: Stage;
    assignee: UserId;
    amount?: number;
    scheduled?: string;
    createdAt: string;
    updatedAt: string;
    unread: boolean;
    logs: Log[];
};

const at = (days: number, h: number) => {
    const d = new Date(`${daysFromToday(days)}T00:00:00`);
    d.setHours(h, (days * 7 + h * 13) % 60);
    return d.toISOString();
};

export function createSeed(): { cases: Case[]; seq: number; me: UserId } {
    type Row = [string, string, string, string, Stage, UserId, number, number?, number?];
    const rows: Row[] = [
        ["株式会社ヤマト工務店", "現場監督 森様", "解体工事", "木造2階建ての解体と、残置物の処分をまとめて相談したい。", "received", "nakamura", -0],
        ["個人のお客様（佐々木様）", "ご本人", "遺品整理", "実家（3LDK）の遺品整理。来月中に終わらせたい。", "received", "nakamura", -1],
        ["東西電機株式会社", "総務部 井上様", "機密文書の処理", "書類の保管箱 約80箱を溶解処理したい。証明書が必要。", "sales", "kobayashi", -3],
        ["有限会社スズキ鉄工", "社長 鈴木様", "金属の買取", "鉄スクラップが毎月2t程度出る。定期の引き取りと買取価格を知りたい。", "sales", "kato", -5],
        ["株式会社ひまわり食品", "工場長 石田様", "産業廃棄物の回収", "製造ラインの入れ替えで出る廃プラ・金属くずの回収。", "contracted", "kobayashi", -9, 380000],
        ["医療法人さくら会", "事務長 小川様", "機密文書の処理", "カルテ保管期限切れの書類 約120箱。", "arranged", "matsumoto", -14, 264000, 4],
        ["株式会社みらい不動産", "管理部 今井様", "遺品整理", "賃貸物件の残置物撤去（2DK）。", "arranged", "matsumoto", -12, 158000, 2],
        ["株式会社大成建設工業", "工事部 原田様", "解体工事", "倉庫（鉄骨平屋）の解体。", "done", "matsumoto", -40, 2450000, -6],
        ["個人のお客様（高木様）", "ご本人", "遺品整理", "一軒家の遺品整理と清掃。", "done", "matsumoto", -30, 420000, -10],
        ["株式会社ノース物流", "総務 斉藤様", "産業廃棄物の回収", "パレット・ストレッチフィルムの定期回収。", "lost", "kato", -20],
        ["株式会社青空印刷", "工場長 片山様", "金属の買取", "アルミ板の端材 月500kg程度。", "done", "matsumoto", -55, 0, -35],
        ["株式会社港南ホテル", "施設課 野口様", "産業廃棄物の回収", "改装工事で出る家具・寝具の処分。", "done", "matsumoto", -70, 610000, -48],
    ];
    const cases = rows.map(([customer, contact, category, content, stage, assignee, d, amount, sch], i): Case => {
        const created = at(d - 1, 10);
        const logs: Log[] = [{ at: created, by: "nakamura", text: "電話で問い合わせを受付" }];
        const order: Stage[] = ["received", "sales", "contracted", "arranged", "done"];
        const reach = stage === "lost" ? 1 : order.indexOf(stage);
        const salesPerson: UserId = assignee === "kato" || i % 2 ? "kato" : "kobayashi";
        if (reach >= 1) logs.push({ at: at(d, 9), by: "nakamura", text: `営業部（${personOf(salesPerson).name}）へ引き継ぎ` });
        if (reach >= 2) logs.push({ at: at(d + 2, 15), by: salesPerson, text: `契約（見積 ¥${(amount ?? 0).toLocaleString()}）` });
        if (reach >= 3) logs.push({ at: at(d + 3, 11), by: salesPerson, text: `業務部へ段取りを依頼（作業予定日 ${daysFromToday(sch ?? 3).slice(5).replace("-", "/")}）` });
        if (reach >= 4) logs.push({ at: at((sch ?? 0) + 0, 17), by: "matsumoto", text: "作業完了。マニフェストを返送済み" });
        if (stage === "lost") logs.push({ at: at(d + 4, 16), by: "kato", text: "失注：他社のほうが安かったため" });
        return {
            id: `q${i + 1}`,
            no: `Q-${String(i + 1).padStart(4, "0")}`,
            customer, contact, category, content, stage,
            assignee: stage === "lost" ? "kato" : assignee,
            amount: amount || undefined,
            scheduled: sch !== undefined ? daysFromToday(sch) : undefined,
            createdAt: created,
            updatedAt: logs[logs.length - 1].at,
            unread: stage === "sales" || (stage === "arranged" && i === 6),
            logs,
        };
    });
    return { cases, seq: cases.length, me: "nakamura" };
}
