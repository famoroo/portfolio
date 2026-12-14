import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "デモ",
    description: "一人情シスが作る業務システムを、実際に触って試せるデモです。データはすべて架空です。",
};

const demos = [
    {
        href: "/demo/approval",
        title: "申請・稟議ワークフロー",
        text: "申請 → 課長 → 部長 → 社長 の承認を、立場を切り替えながら試せます。差し戻しやコメントも使えます。",
    },
    {
        href: "/demo/contract",
        title: "契約管理",
        text: "取引先・品目・現場ごとの契約を管理。期限が近い契約のお知らせ、更新・改訂の履歴、CSVの取り込みと出力。",
    },
    {
        href: "/demo/inquiry",
        title: "問い合わせ・案件管理",
        text: "現場で受けた問い合わせを営業へ引き継ぎ、契約・段取り・完了までをボードで共有。集計もその場で。",
    },
    {
        href: "/demo/onboarding",
        title: "入社手続きの書類管理",
        text: "入社予定者ごとの書類の提出状況をチェック。口座や年金番号は人事部だけが見られます。",
    },
    {
        href: "/demo/monitor",
        title: "業績モニタリング",
        text: "拠点ごとの入出荷量と設備の稼働状況をグラフで確認。日々の入力から月次集計まで自動で。",
    },
    {
        href: "/demo/report",
        title: "帳票の自動作成",
        text: "CSVを読み込むだけで、部門別の損益表や入出荷の推移表ができあがります。",
    },
];

export default function DemoIndex() {
    return (
        <main className="bg-grid min-h-screen">
            <div className="mx-auto max-w-4xl px-5 py-16 md:py-24">
                <p className="text-sm font-extrabold tracking-[0.2em] text-brand">DEMO</p>
                <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">実際に触って試せるデモ</h1>
                <p className="mt-4 leading-relaxed text-ink-muted">
                    これまでに作ってきた業務システムを、架空のデータで再現しました。ログインは不要です。
                    操作した内容はお使いのブラウザにだけ保存され、いつでも最初の状態に戻せます。会社名・人名・数値はすべて架空です。
                </p>
                <ul className="mt-10 grid grid-cols-1 gap-4">
                    {demos.map((d) => (
                        <li key={d.title}>
                            <Link href={d.href} className="group flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(30,50,80,.08)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(30,50,80,.14)] sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                                <div>
                                    <h2 className="text-lg font-extrabold">{d.title}</h2>
                                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{d.text}</p>
                                </div>
                                <span className="flex-none self-start rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition group-hover:bg-brand-dark sm:self-auto">試してみる →</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <p className="mt-10 text-sm">
                    <Link href="/works" className="font-bold text-brand hover:underline">← 一人情シスのサイトに戻る</Link>
                </p>
            </div>
        </main>
    );
}
