"use server";

import { resend } from "@/lib/resend/resend";

import { format } from "date-fns";
import { ja } from "date-fns/locale";

type NotifyMailContactParams = {
    id: string;
    title: string;
    name: string;
    email?: string | null;
    body: string;
}

// フォームの入力をそのままHTMLに埋め込まないよう、記号を置き換える
function escapeHtml(value: string) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}
export async function notifyMailContact(params: NotifyMailContactParams) {
    try {
        const { title, name, email, body } = params
        const html = `
        <div>
            <p><strong>件名：</strong>${escapeHtml(title)}</p>
            <p><strong>お名前：</strong>${escapeHtml(name)}</p>
            <p><strong>メールアドレス：</strong>${escapeHtml(email ?? "")}</p>
            <p><strong>内容：</strong></p>
            <p style="white-space: pre-wrap;">${escapeHtml(body)}</p>
            <hr />
            <p style="font-size: 0.9em; color: #666;">
                このメールはシステムから自動送信されています。返信すると、お問い合わせいただいた方に届きます。
            </p>
        </div>`

        const data = await resend.emails.send({
            from: "一人情シス サイト <no-reply@famoroo.com>",
            to: process.env.TO_EMAIL!,
            ...(email ? { replyTo: email } : {}),
            subject: `サイトからお問い合わせがありました: ${format(new Date(), 'yyyy年MM月dd日 HH:mm', { locale: ja })}`,
            html: html,
        });

        return { success: true, data };
    } catch (error) {
        console.error("メール送信失敗:", error);
        return { success: false, error };
    }
}

