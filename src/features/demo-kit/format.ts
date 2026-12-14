export const yen = (n: number) => `¥${Math.round(n).toLocaleString("ja-JP")}`;
export const num = (n: number, digits = 0) => n.toLocaleString("ja-JP", { maximumFractionDigits: digits, minimumFractionDigits: digits });

const pad = (n: number) => String(n).padStart(2, "0");

/** 2026/12/14 */
export const ymd = (iso: string) => {
    const d = new Date(iso);
    return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())}`;
};

/** 12/14 16:16 */
export const mdhm = (iso: string) => {
    const d = new Date(iso);
    return `${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

/** 日付だけの文字列 YYYY-MM-DD（ローカル時刻） */
export const dateKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** 今日から n 日後の YYYY-MM-DD */
export const daysFromToday = (n: number) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return dateKey(d);
};

/** 今日から見た残り日数（過ぎていればマイナス） */
export const daysLeft = (date: string) => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    const d = new Date(`${date}T00:00:00`);
    return Math.round((d.getTime() - t.getTime()) / 86400000);
};

/** 期間のうち、今日までに過ぎた割合（0〜100） */
export const elapsedPct = (start: string, end: string) => {
    const s = new Date(`${start}T00:00:00`).getTime();
    const e = new Date(`${end}T00:00:00`).getTime();
    return Math.max(0, Math.min(100, ((Date.now() - s) / (e - s)) * 100));
};
