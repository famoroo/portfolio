import type { Metadata } from "next";

import ClientLayout from "./ClientLayout";

export const metadata: Metadata = { title: "問い合わせ・案件管理（デモ）" };

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ClientLayout>{children}</ClientLayout>;
}
