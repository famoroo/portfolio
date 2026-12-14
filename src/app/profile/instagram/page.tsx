import ClientPageForInstagram from "./clientPage";

import { getInstagramMedia } from "@/lib/instagram";

export default async function InstagramPage() {
    const result = await getInstagramMedia();
    return (
        <ClientPageForInstagram
            posts={result.data}
            cursor={result.nextCursor}
            />
    );
}
