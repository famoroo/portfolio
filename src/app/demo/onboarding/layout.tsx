import type { Metadata } from "next";

import ClientLayout from "./ClientLayout";

export const metadata: Metadata = { title: "入社手続き 書類管理（デモ）" };

export default function Layout({ children }: { children: React.ReactNode }) {
    return <ClientLayout>{children}</ClientLayout>;
}
