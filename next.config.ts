import type { NextConfig } from "next";
/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
    reactStrictMode: true,
    experimental: {
        optimizeCss: true, // Tailwind v4 と相性良い
    },
	// for instagram
	images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "*.cdninstagram.com",
            },
            {
                protocol: "https",
                hostname: "*.fbcdn.net",
            },
        ],
    },
};

export default nextConfig;
