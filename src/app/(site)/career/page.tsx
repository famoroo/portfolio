import { permanentRedirect } from "next/navigation";

// 経歴はプロフィールページにまとめました
export default function CareerPage() {
    permanentRedirect("/profile#career");
}
