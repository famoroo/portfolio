"use client";

import DemoShell, { icons } from "@/features/demo-kit/DemoShell";
import { statusOf } from "@/features/contract/data";
import { ContractProvider, useContracts } from "@/features/contract/store";

function Shell({ children }: { children: React.ReactNode }) {
    const { ready, reset, contracts } = useContracts();
    const alerts = contracts.filter((c) => ["soon", "expired"].includes(statusOf(c))).length;
    return (
        <DemoShell
            basePath="/demo/contract"
            systemName="契約管理システム"
            icon={icons.contract}
            ready={ready}
            onReset={reset}
            nav={[
                { href: "/demo/contract", label: "ホーム", icon: icons.home, badge: alerts },
                { href: "/demo/contract/list", label: "契約一覧", icon: icons.list },
                { href: "/demo/contract/new", label: "新規登録", icon: icons.plus },
            ]}
            >
            {children}
        </DemoShell>
    );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return (
        <ContractProvider>
            <Shell>{children}</Shell>
        </ContractProvider>
    );
}
