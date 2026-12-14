import type { Metadata } from "next";

import DemoShell, { icons } from "@/features/demo-kit/DemoShell";

export const metadata: Metadata = { title: "帳票の自動作成ツール（デモ）" };

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <DemoShell basePath="/demo/report" systemName="帳票の自動作成ツール" icon={icons.table} ready nav={[]}>
            {children}
        </DemoShell>
    );
}
