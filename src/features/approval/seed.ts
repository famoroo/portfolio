import { buildRoute } from "./master";
import type { ApprovalRequest, HistoryEntry, RequestType, Step, UserId } from "./types";

type Act = { by?: UserId; action: "approve" | "return" | "reject"; comment?: string; hoursLater: number };

type Def = {
    type: RequestType;
    title: string;
    amount: number;
    reason: string;
    attachments?: string[];
    applicantId?: UserId;
    daysAgo: number;
    acts: Act[];
};

const defs: Def[] = [
    {
        type: "purchase",
        title: "営業用ノートPCの入れ替え（2台）",
        amount: 380_000,
        reason: "購入から6年が経ち、起動や見積書の作成に時間がかかるようになったため、2台を入れ替えたい。",
        attachments: ["見積書_PC2台.pdf"],
        daysAgo: 1,
        acts: [],
    },
    {
        type: "trip",
        title: "福岡・展示会への出張（2日間）",
        amount: 86_000,
        reason: "業界の展示会に出展する取引先の応援と、新規の商談のため。",
        daysAgo: 2,
        acts: [{ action: "approve", comment: "成果の報告をお願いします。", hoursLater: 5 }],
    },
    {
        type: "ringi",
        title: "新規取引先との業務委託契約の締結",
        amount: 1_200_000,
        reason: "倉庫の配送業務の一部を委託するため、年間契約を結びたい。相見積もり3社のうち、最も条件の良い会社を選定。",
        attachments: ["業務委託契約書_案.pdf", "相見積もり比較表.xlsx"],
        daysAgo: 4,
        acts: [
            { action: "approve", hoursLater: 3 },
            { action: "approve", comment: "契約期間の自動更新の条項だけ確認しておいてください。", hoursLater: 20 },
        ],
    },
    {
        type: "ringi",
        title: "本社会議室の改装工事",
        amount: 1_450_000,
        reason: "オンライン会議用の機器と防音工事を入れ、来客にも使える会議室にしたい。工事業者2社から見積もりを取得済み。",
        attachments: ["改装工事_見積書.pdf", "レイアウト案.pdf"],
        daysAgo: 5,
        acts: [
            { action: "approve", hoursLater: 2 },
            { action: "approve", hoursLater: 6 },
            { action: "approve", comment: "予算内です。問題ありません。", hoursLater: 26 },
        ],
    },
    {
        type: "purchase",
        title: "名刺管理ソフトの年間契約",
        amount: 66_000,
        reason: "名刺の情報を営業部で共有し、引き継ぎをしやすくするため。",
        daysAgo: 6,
        acts: [{ action: "return", comment: "ほかのソフトとの比較を1つ添えてください。", hoursLater: 4 }],
    },
    {
        type: "trip",
        title: "大阪支店への出張（1日）",
        amount: 32_000,
        reason: "大阪支店の新しい担当者への引き継ぎのため。",
        daysAgo: 9,
        acts: [
            { action: "approve", hoursLater: 1 },
            { action: "approve", hoursLater: 3 },
        ],
    },
    {
        type: "ringi",
        title: "展示会への出展（来年春）",
        amount: 850_000,
        reason: "新サービスの認知を広げるため、来年春の展示会に出展したい。",
        attachments: ["出展企画書.pdf"],
        daysAgo: 14,
        acts: [
            { action: "approve", hoursLater: 2 },
            { action: "approve", hoursLater: 8 },
            { action: "approve", hoursLater: 20 },
            { action: "approve", comment: "期待しています。準備を進めてください。", hoursLater: 30 },
        ],
    },
    {
        type: "purchase",
        title: "高機能チェアの購入（営業部全員分）",
        amount: 960_000,
        reason: "長時間のデスクワークでの負担を減らすため。",
        daysAgo: 20,
        acts: [
            { action: "approve", hoursLater: 4 },
            { action: "reject", comment: "今期の予算では難しいため、来期にあらためて検討しましょう。", hoursLater: 24 },
        ],
    },
];

function hoursAfter(base: Date, h: number) {
    return new Date(base.getTime() + h * 3_600_000);
}

export function createSeed(now = new Date()): { requests: ApprovalRequest[]; seq: number } {
    const year = now.getFullYear();
    const requests = defs.map((d, i): ApprovalRequest => {
        const created = new Date(now.getTime() - d.daysAgo * 86_400_000);
        created.setHours(9 + (i % 6), 10 + i * 5, 0, 0);
        const applicantId = d.applicantId ?? "yamada";
        const route = buildRoute(d.type, d.amount);
        const steps: Step[] = route.map((r) => ({ ...r, status: "waiting" }));
        const history: HistoryEntry[] = [{ at: created.toISOString(), userId: applicantId, action: "submit" }];
        let status: ApprovalRequest["status"] = "in_progress";
        let last = created;

        d.acts.forEach((a, idx) => {
            const step = steps[idx];
            const at = hoursAfter(created, a.hoursLater);
            last = at;
            step.actedAt = at.toISOString();
            history.push({ at: at.toISOString(), userId: step.approverId, action: a.action, comment: a.comment });
            if (a.action === "approve") step.status = "approved";
            if (a.action === "return") { step.status = "returned"; status = "returned"; }
            if (a.action === "reject") { step.status = "rejected"; status = "rejected"; }
        });

        if (status === "in_progress") {
            const next = steps.find((s) => s.status === "waiting");
            if (next) next.status = "current";
            else status = "approved";
        } else {
            steps.forEach((s) => { if (s.status === "waiting") s.status = "canceled"; });
        }

        return {
            id: `r${i + 1}`,
            no: `R-${year}-${String(defs.length - i).padStart(4, "0")}`,
            type: d.type,
            title: d.title,
            amount: d.amount,
            reason: d.reason,
            attachments: d.attachments ?? [],
            applicantId,
            createdAt: created.toISOString(),
            updatedAt: last.toISOString(),
            status,
            steps,
            history,
        };
    });
    return { requests, seq: defs.length };
}
