/** ダブルクォート対応の簡易CSVパーサー */
export function parseCsv(text: string): string[][] {
    const rows: string[][] = [];
    let row: string[] = [];
    let cell = "";
    let quoted = false;
    const src = text.replace(/^﻿/, "");
    for (let i = 0; i < src.length; i++) {
        const c = src[i];
        if (quoted) {
            if (c === '"' && src[i + 1] === '"') { cell += '"'; i++; }
            else if (c === '"') quoted = false;
            else cell += c;
        } else if (c === '"') quoted = true;
        else if (c === ",") { row.push(cell); cell = ""; }
        else if (c === "\n" || c === "\r") {
            if (c === "\r" && src[i + 1] === "\n") i++;
            row.push(cell); cell = "";
            if (row.some((v) => v.trim() !== "")) rows.push(row);
            row = [];
        } else cell += c;
    }
    row.push(cell);
    if (row.some((v) => v.trim() !== "")) rows.push(row);
    return rows;
}

export function toCsv(rows: (string | number)[][]): string {
    return rows
        .map((r) => r.map((v) => {
            const s = String(v);
            return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        }).join(","))
        .join("\r\n");
}

/** Excel で文字化けしないよう BOM 付きで保存する */
export function downloadCsv(filename: string, rows: (string | number)[][]) {
    const blob = new Blob(["﻿" + toCsv(rows)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

/** ファイルを UTF-8 / Shift_JIS のどちらでも読めるようにする */
export async function readTextFile(file: File): Promise<string> {
    const buf = await file.arrayBuffer();
    const utf8 = new TextDecoder("utf-8").decode(buf);
    if (!utf8.includes("�")) return utf8;
    return new TextDecoder("shift_jis").decode(buf);
}
