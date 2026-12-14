import { permanentRedirect } from "next/navigation";

// 使っている技術はプロフィールページにまとめました
export default function SkillsPage() {
    permanentRedirect("/profile#skills");
}
