import type { Metadata } from "next";

import ClientPageForContact from "./clientPage";

export const metadata: Metadata = {
    title: "お問い合わせ",
    description: "業務システム開発・集計の自動化・システム改修・ホームページ制作のご相談はこちらから。ご相談・お見積りは無料です。",
};

export default async function PageForContact() {
    return (
        <ClientPageForContact />
    );
}
