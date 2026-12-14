import type { RequestStatus, RequestType, StepKind, StepStatus, User, UserId } from "./types";

// 登場人物はすべて架空です
export const COMPANY_NAME = "株式会社サンプル商事";

export const users: Record<UserId, User> = {
    yamada: { id: "yamada", name: "山田 太郎", dept: "営業部", title: "担当", color: "#3B82F6" },
    sato: { id: "sato", name: "佐藤 花子", dept: "営業部", title: "課長", color: "#12A37F" },
    suzuki: { id: "suzuki", name: "鈴木 一郎", dept: "営業部", title: "部長", color: "#8B5CF6" },
    takahashi: { id: "takahashi", name: "高橋 美咲", dept: "経理部", title: "課長", color: "#F59E0B" },
    tanaka: { id: "tanaka", name: "田中 誠", dept: "経営", title: "代表取締役", color: "#1E3250" },
};

export const userList: User[] = Object.values(users);

export const requestTypes: Record<RequestType, { label: string; desc: string }> = {
    ringi: { label: "稟議書", desc: "契約・投資など、会社としての決裁が必要なもの" },
    purchase: { label: "購入申請", desc: "備品・ソフトウェアなどの購入" },
    trip: { label: "出張申請", desc: "出張の事前申請と概算費用" },
};

export const statusLabels: Record<RequestStatus, string> = {
    in_progress: "承認待ち",
    returned: "差し戻し",
    approved: "決裁済み",
    rejected: "却下",
    withdrawn: "取り下げ",
};

export const stepKindLabels: Record<StepKind, string> = {
    approve: "承認",
    consult: "合議",
    decide: "決裁",
};

export const stepStatusLabels: Record<StepStatus, string> = {
    waiting: "未着手",
    current: "確認中",
    approved: "承認済み",
    returned: "差し戻し",
    rejected: "却下",
    canceled: "—",
};

// 承認ルートの決まり（金額と種類で自動で決まる）
export const ROUTE_RULES = [
    "課長 → 部長 の承認はすべての申請に入ります",
    "稟議書・購入申請で10万円以上のときは、経理部の合議が入ります",
    "稟議書、または100万円以上の申請は、社長の決裁まで回ります",
];

export function buildRoute(type: RequestType, amount: number): { kind: StepKind; approverId: UserId }[] {
    const route: { kind: StepKind; approverId: UserId }[] = [
        { kind: "approve", approverId: "sato" },
        { kind: "approve", approverId: "suzuki" },
    ];
    if ((type === "ringi" || type === "purchase") && amount >= 100_000) {
        route.push({ kind: "consult", approverId: "takahashi" });
    }
    if (type === "ringi" || amount >= 1_000_000) {
        route.push({ kind: "decide", approverId: "tanaka" });
    }
    return route;
}
