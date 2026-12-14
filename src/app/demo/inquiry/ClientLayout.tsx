"use client";

import DemoShell, { PersonSwitcher, icons } from "@/features/demo-kit/DemoShell";
import { people, type UserId } from "@/features/inquiry/data";
import { InquiryProvider, isMine, useInquiry } from "@/features/inquiry/store";

function Shell({ children }: { children: React.ReactNode }) {
    const { ready, reset, cases, me, switchUser } = useInquiry();
    const count = (id: UserId) => cases.filter((c) => isMine(c, id)).length;
    return (
        <DemoShell
            basePath="/demo/inquiry"
            systemName="問い合わせ・案件管理"
            icon={icons.phone}
            ready={ready}
            onReset={reset}
            nav={[
                { href: "/demo/inquiry", label: "案件ボード", icon: icons.board, badge: cases.filter((c) => c.unread && c.assignee === me).length },
                { href: "/demo/inquiry/new", label: "問い合わせ受付", icon: icons.plus },
                { href: "/demo/inquiry/summary", label: "集計", icon: icons.chart },
            ]}
            right={
                <PersonSwitcher
                    people={people.map((p) => ({ ...p, badge: count(p.id) }))}
                    currentId={me}
                    onChange={(id) => switchUser(id as UserId)}
                    caption="立場を切り替えて、引き継ぎの流れを試せます"
                    />
            }
            >
            {children}
        </DemoShell>
    );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return <InquiryProvider><Shell>{children}</Shell></InquiryProvider>;
}
