"use client";

import DemoShell, { PersonSwitcher, icons } from "@/features/demo-kit/DemoShell";
import { pending, viewers, type ViewerId } from "@/features/onboarding/data";
import { OnboardingProvider, useOnboarding } from "@/features/onboarding/store";
import { useVisibleHires } from "@/features/onboarding/ui";

function Shell({ children }: { children: React.ReactNode }) {
    const { ready, reset, viewer, switchViewer } = useOnboarding();
    const hires = useVisibleHires();
    return (
        <DemoShell
            basePath="/demo/onboarding"
            systemName="入社手続き 書類管理"
            icon={icons.doc}
            ready={ready}
            onReset={reset}
            nav={[
                { href: "/demo/onboarding", label: "入社予定者", icon: icons.users },
                { href: "/demo/onboarding/pending", label: "未提出の書類", icon: icons.list, badge: hires.reduce((a, h) => a + pending(h).length, 0) },
            ]}
            right={<PersonSwitcher people={viewers} currentId={viewer} onChange={(id) => switchViewer(id as ViewerId)} caption="立場を切り替えると、見られる情報が変わります" />}
            >
            {children}
        </DemoShell>
    );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return <OnboardingProvider><Shell>{children}</Shell></OnboardingProvider>;
}
