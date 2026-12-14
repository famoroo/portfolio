"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { PageTitle, btnPrimary, card, inputCls, labelCls } from "@/features/demo-kit/ui";
import { categories } from "@/features/inquiry/data";
import { useInquiry } from "@/features/inquiry/store";

export default function Receive() {
    const router = useRouter();
    const { receive } = useInquiry();
    const [customer, setCustomer] = useState("");
    const [contact, setContact] = useState("");
    const [category, setCategory] = useState(categories[0]);
    const [content, setContent] = useState("");
    const [error, setError] = useState("");

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!customer.trim() || !content.trim()) return setError("お客様名と内容を入力してください。");
        const id = receive({ customer: customer.trim(), contact: contact.trim() || "—", category, content: content.trim() });
        router.push(`/demo/inquiry/${id}`);
    };

    return (
        <form onSubmit={submit} className="grid grid-cols-1 gap-5">
            <PageTitle title="問い合わせを受付" lead="電話や来店で受けた内容を、その場で入力します。受付後に営業部へ引き継げます。" />
            <section className={`${card} grid grid-cols-1 gap-5`}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div><label htmlFor="customer" className={labelCls}>お客様名</label><input id="customer" value={customer} onChange={(e) => setCustomer(e.target.value)} className={inputCls} placeholder="例：株式会社〇〇" /></div>
                    <div><label htmlFor="contact" className={labelCls}>ご担当者</label><input id="contact" value={contact} onChange={(e) => setContact(e.target.value)} className={inputCls} placeholder="例：総務部 山本様" /></div>
                </div>
                <fieldset>
                    <legend className={labelCls}>種類</legend>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((v) => (
                            <label key={v} className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-bold transition ${category === v ? "border-brand bg-brand text-white" : "border-navy/15 text-ink-muted hover:border-brand"}`}>
                                <input type="radio" name="category" checked={category === v} onChange={() => setCategory(v)} className="sr-only" />{v}
                            </label>
                        ))}
                    </div>
                </fieldset>
                <div><label htmlFor="content" className={labelCls}>お問い合わせ内容</label><textarea id="content" rows={4} value={content} onChange={(e) => setContent(e.target.value)} className={inputCls} placeholder="例：倉庫の片付けで出る不用品をまとめて回収してほしい。量は2tトラック1台分くらい。" /></div>
            </section>
            {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600">{error}</p>}
            <div className="flex justify-end"><button type="submit" className={btnPrimary}>受付する</button></div>
        </form>
    );
}
