export type UserId = "yamada" | "sato" | "suzuki" | "takahashi" | "tanaka";

export type User = {
    id: UserId;
    name: string;
    dept: string;
    title: string;
    color: string;
};

export type RequestType = "ringi" | "purchase" | "trip";

export type RequestStatus = "in_progress" | "returned" | "approved" | "rejected" | "withdrawn";

export type StepKind = "approve" | "consult" | "decide";

export type StepStatus = "waiting" | "current" | "approved" | "returned" | "rejected" | "canceled";

export type Step = {
    kind: StepKind;
    approverId: UserId;
    status: StepStatus;
    actedAt?: string;
};

export type HistoryAction = "submit" | "approve" | "return" | "reject" | "withdraw" | "resubmit" | "comment";

export type HistoryEntry = {
    at: string;
    userId: UserId;
    action: HistoryAction;
    comment?: string;
};

export type ApprovalRequest = {
    id: string;
    no: string;
    type: RequestType;
    title: string;
    amount: number;
    reason: string;
    attachments: string[];
    applicantId: UserId;
    createdAt: string;
    updatedAt: string;
    status: RequestStatus;
    steps: Step[];
    history: HistoryEntry[];
};

export type RequestInput = {
    type: RequestType;
    title: string;
    amount: number;
    reason: string;
    attachments: string[];
};
