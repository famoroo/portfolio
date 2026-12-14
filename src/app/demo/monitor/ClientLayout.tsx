"use client";

import DemoShell, { PersonSwitcher, icons } from "@/features/demo-kit/DemoShell";
import { viewers, type ViewerId } from "@/features/monitor/data";
import { MonitorProvider, useMonitor } from "@/features/monitor/store";

function Shell({ children }: { children: React.ReactNode }) {
    const { ready, reset, viewer, switchViewer } = useMonitor();
    return (
        <DemoShell
            basePath="/demo/monitor"
            systemName="業績モニタリング"
            icon={icons.chart}
            ready={ready}
            onReset={reset}
            nav={[
                { href: "/demo/monitor", label: "ダッシュボード", icon: icons.chart },
                { href: "/demo/monitor/input", label: "日次入力", icon: icons.edit },
                { href: "/demo/monitor/monthly", label: "月次集計", icon: icons.table },
            ]}
            right={<PersonSwitcher people={viewers} currentId={viewer.id} onChange={(id) => switchViewer(id as ViewerId)} caption="立場を切り替えると、見られる拠点が変わります" />}
            >
            {children}
        </DemoShell>
    );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return <MonitorProvider><Shell>{children}</Shell></MonitorProvider>;
}
