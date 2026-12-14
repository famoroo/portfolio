import type { Metadata } from "next";

import ClientLayout from "./ClientLayout";

export const metadata: Metadata = { title: "契約管理システム（デモ）" };

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ClientLayout>{children}</ClientLayout>;
}
