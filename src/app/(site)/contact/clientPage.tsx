"use client";

import {
    Alert,
    Box,
    Button,
    Stack,
    Link,
} from "@mui/material";

import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useMemo, useTransition } from "react";

import { EmailContactCreateInput, emailContactCreateSchema } from "@/schemas/emailContactSchema";

import { notifyMailContact } from "@/lib/actions/sendEmail";
import { createEmailContact } from "@/lib/actions/emailContact";

import { toast } from "react-toastify";

import DialogConfirm from "@/components/DialogConfirm";
import TextInputField from "@/components/form/TextInputField";
import TextareaInputField from "@/components/form/TextareaInputField";
import PageHeader from "@/components/site/PageHeader";
import { COCONALA_PROFILE_URL, services } from "@/constants/site";

import { getRecaptchaEnterpriseToken } from "@/lib/recaptcha/recaptchaClient";

declare global {
    interface Window {
        grecaptcha: {
            enterprise: {
                ready: (callback: () => void) => void;
                execute: (siteKey: string, options: { action: string }) => Promise<string>;
            };
        };
    }
}

export default function ClientPageForContact({
    onSuccess,
}: {
    onSuccess?: () => void;
}) {
    const color = "primary";

    const baseDefaults = useMemo(() => ({
        title: "",
        name: "",
        email: "",
        body: "",
    }), []);

    const methods = useForm<EmailContactCreateInput>({
        resolver: zodResolver(emailContactCreateSchema),
        defaultValues: baseDefaults,
        mode: "onBlur",
    });

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [formData, setFormData] = useState<EmailContactCreateInput | null>(null);
    const handleConfirmSubmit = (data: EmailContactCreateInput) => {
        setFormData(data);
        setConfirmOpen(true);
    };
    const handleConfirmedSubmit = async () => {
        if (!formData) return;
        await onSubmit(formData);
        setConfirmOpen(false);
    };

    const [pending, start] = useTransition();
    const onSubmit = async (data: EmailContactCreateInput) => {
        try {
            // TODO swrにする？
            start(async () => {
                const token = await getRecaptchaEnterpriseToken();
                const payload = {
                    ...data,
                    recaptchaToken: token,
                };
                const created = await createEmailContact(payload);
                if(created) {
                    await notifyMailContact(created);

                    toast.success("問い合わせを受け付けました");
                    // router.replace(`/`);
                }

                methods.reset(); // フォームリセット
            });
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "");
        } finally {
            setTimeout(() => {
                start(() => {
                    onSuccess?.();
                });
            }, 500);
        }
    };

    return (
        <>
            <PageHeader
                en="CONTACT"
                title="お問い合わせ"
                lead="お仕事のご依頼は、ココナラから受け付けています。「こんなことはできる？」というご質問だけなら、下のフォームからもどうぞ。"
                />

            <section className="bg-brand-light">
                <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
                    <div className="rounded-2xl border-2 border-brand/30 bg-white p-6 md:p-8">
                        <p className="text-sm font-bold text-brand">ご依頼の方へ</p>
                        <h2 className="mt-1 text-xl font-extrabold text-navy md:text-2xl">お仕事のご依頼は、ココナラからお願いします</h2>
                        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                            お支払いはココナラが預かり、納品を確認してから支払われる仕組みです。
                            見積り・やり取り・納品もすべてココナラの中で行うので、初めての方も安心してご依頼いただけます。
                            ご相談・お見積りは無料です。
                        </p>
                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {services.map((service) => (
                                <a
                                    key={service.id}
                                    href={service.coconalaUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-navy/10 bg-paper px-4 py-3 transition hover:border-brand hover:bg-brand-light"
                                    >
                                    <span className="min-w-0">
                                        <span className="block text-xs text-ink-soft">{service.price}</span>
                                        <span className="block font-bold text-navy">{service.title}</span>
                                    </span>
                                    <span className="shrink-0 text-sm font-bold text-brand"><span className="hidden md:inline">ココナラで見る </span>↗</span>
                                </a>
                            ))}
                        </div>
                        <a
                            href={COCONALA_PROFILE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-block text-sm font-bold text-brand hover:underline"
                            >
                            どれに当てはまるかわからない方は、プロフィールからメッセージでご相談ください ↗
                        </a>
                    </div>
                </div>
            </section>

            <section className="bg-white">
                <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1fr_1.6fr] md:py-20">
                    <aside className="grid content-start gap-5">
                        <div className="rounded-2xl bg-paper p-6">
                            <h2 className="font-extrabold text-navy">ご質問だけの方は、こちらのフォームから</h2>
                            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                                「こんなことはできる？」「だいたいいくらくらい？」といったご質問にお答えします。
                                正式なご依頼とお支払いは、ココナラでお願いしています。
                            </p>
                        </div>
                        <div className="rounded-2xl bg-paper p-6">
                            <h2 className="font-extrabold text-navy">教えていただけると助かること</h2>
                            <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-ink-muted">
                                <li>・今の業務の流れと、困っていること</li>
                                <li>・今お使いの書類・Excel・システム（あれば）</li>
                                <li>・ご希望の時期とご予算（決まっていれば）</li>
                            </ul>
                            <p className="mt-3 text-sm leading-relaxed text-ink-muted">まとまっていなくても大丈夫です。わかる範囲でお書きください。</p>
                        </div>
                        <div className="rounded-2xl bg-paper p-6">
                            <h2 className="font-extrabold text-navy">お返事について</h2>
                            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                                原則24時間以内に、ご入力のメールアドレスへお返事します。
                                対応時間は、平日18:00〜23:00、土曜9:00〜18:00です。
                            </p>
                        </div>
                    </aside>

                    <Box>
                        <FormProvider
                            {...methods}
                            >
                            <form onSubmit={methods.handleSubmit(handleConfirmSubmit)}>
                                <Stack spacing={3}>
                                    <TextInputField
                                        name="name"
                                        label="お名前（会社名）"
                                        />

                                    <TextInputField
                                        name="email"
                                        label="メールアドレス"
                                        />

                                    <TextInputField
                                        name="title"
                                        label="件名"
                                        />

                                    <TextareaInputField
                                        name="body"
                                        label="ご相談内容"
                                        />

                                    <Box sx={{ mt: 2 }}>
                                        <Button
                                            type="submit"
                                            variant="contained"
                                            className="g-recaptcha"
                                            fullWidth
                                            size="large"
                                            sx={{
                                                fontWeight: "bold",
                                                fontSize: "1.15em",
                                                py: 2,
                                                borderRadius: "40px",
                                                color: "white",
                                                backgroundColor: "#12A37F",
                                                boxShadow: "0 8px 20px rgba(18,163,127,.3)",
                                                "&:hover": { backgroundColor: "#0E8667" },
                                            }}
                                            loading={pending}
                                            loadingPosition="start"
                                            >
                                            確認して送信する
                                        </Button>
                                    </Box>

                                    <Alert icon={false} severity="info">
                                        このサイトは reCAPTCHA Enterprise によって保護されており、Google の
                                        <Link href="https://policies.google.com/privacy" target="_blank">プライバシーポリシー</Link> と
                                        <Link href="https://policies.google.com/terms" target="_blank">利用規約</Link> が適用されます。
                                        ご入力いただいた情報は、お問い合わせへのお返事にのみ使います。
                                    </Alert>
                                </Stack>
                            </form>
                        </FormProvider>
                    </Box>
                </div>
            </section>

            <DialogConfirm
                isOpen={confirmOpen}
                onDone={handleConfirmedSubmit}
                onCancel={() => setConfirmOpen(false)}
                text={`問い合わせを送信しますか?`}
                okText={`送信する`}
                color={color}
                />
        </>
    );
}
