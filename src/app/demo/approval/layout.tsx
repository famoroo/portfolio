import type { Metadata } from "next";

import AppShell from "@/features/approval/AppShell";
import { ApprovalProvider } from "@/features/approval/store";

export const metadata: Metadata = {
    title: "申請・稟議ワークフロー",
};

export default function ApprovalLayout({ children }: { children: React.ReactNode }) {
    return (
        <ApprovalProvider>
            <AppShell>{children}</AppShell>
        </ApprovalProvider>
    );
}
