import ClientPageForInstagram from "./clientPage";

import { getInstagramMedia, type InstagramMediaResult } from "@/lib/instagram";

// 1時間ごとに取り直す
export const revalidate = 3600;

export default async function InstagramPage() {
    // トークンの期限切れなどで取得できなくても、ビルドやページ全体は止めない
    let result: InstagramMediaResult = { data: [], nextCursor: null };
    try {
        result = await getInstagramMedia();
    } catch (e) {
        console.error(e);
    }
    return (
        <ClientPageForInstagram
            posts={result.data}
            cursor={result.nextCursor}
            />
    );
}
