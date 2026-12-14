import Script from "next/script";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

// サイト（トップ・実績・プロフィール・お問い合わせ）共通のヘッダーとフッター
export default function SiteLayout({ children }: { children: React.ReactNode }) {
	return (
		<>
			<Header />
			<main>
				{children}
			</main>
			<Footer />

			<ToastContainer
				position="bottom-center"
				autoClose={3000}
				hideProgressBar={false}
				newestOnTop={false}
				closeOnClick
				pauseOnFocusLoss
				draggable
				pauseOnHover
			/>

			{/* reCAPTCHA enterprise */}
			<Script
				src={`https://www.google.com/recaptcha/enterprise.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
				strategy="afterInteractive"
				/>
		</>
	);
}
