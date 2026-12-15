import type { MetadataRoute } from "next";

const BASE = "https://www.famoroo.com";

const paths = [
    "",
    "/works",
    "/profile",
    "/career",
    "/skills",
    "/contact",
    "/demo",
    "/demo/approval",
    "/demo/contract",
    "/demo/inquiry",
    "/demo/onboarding",
    "/demo/monitor",
    "/demo/report",
];

export default function sitemap(): MetadataRoute.Sitemap {
    return paths.map((path) => ({
        url: `${BASE}${path}`,
        changeFrequency: "monthly",
        priority: path === "" ? 1 : path.startsWith("/demo/") ? 0.5 : 0.8,
    }));
}
