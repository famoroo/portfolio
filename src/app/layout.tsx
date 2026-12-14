import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

import Script from "next/script";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: {
		default: "一人情シス｜IT担当がいない会社の「外注の情シス」",
		template: "%s｜一人情シス",
	},
	description: "紙・Excelの業務をWebシステムに。業務システム開発、CSV・Excel集計の自動化、既存システムの改修、業種に合わせたホームページ制作を承ります。社内SE歴14年・業務システム20本以上。",
	robots: {
		index: false,
		follow: false,
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="ja"
			>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}
				>
				<AppRouterCacheProvider>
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
				</AppRouterCacheProvider>
			</body>
		</html>
	);
}
