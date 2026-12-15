import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL("https://www.famoroo.com"),
	title: {
		default: "一人情シス｜IT担当がいない会社の「外注の情シス」",
		template: "%s｜一人情シス",
	},
	description: "紙・Excelの業務をWebシステムに。業務システム開発、CSV・Excel集計の自動化、既存システムの改修、業種に合わせたホームページ制作を承ります。社内SE歴14年・業務システム20本以上。",
	openGraph: {
		siteName: "一人情シス",
		locale: "ja_JP",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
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
					{children}
				</AppRouterCacheProvider>
			</body>
		</html>
	);
}
