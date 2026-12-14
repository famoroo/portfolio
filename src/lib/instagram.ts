import "server-only";

export type InstagramMedia = {
    id: string;
    caption?: string;
    media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
    media_url: string;
    thumbnail_url?: string;
    permalink: string;
    timestamp: string;
};

export type InstagramMediaResult = {
    data: InstagramMedia[];
    nextCursor: string | null;
};

export async function getInstagramMedia(
    after?: string
): Promise<InstagramMediaResult> {
    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;

    if (!accessToken) {
        throw new Error("INSTAGRAM_ACCESS_TOKEN is not defined");
    }

    const params = new URLSearchParams({
        fields: [
            "id",
            "caption",
            "media_type",
            "media_url",
            "thumbnail_url",
            "permalink",
            "timestamp",
        ].join(","),
        access_token: accessToken,
        limit: "12",
    });

    if (after) {
        params.set("after", after);
    }

    const response = await fetch(
        `https://graph.instagram.com/me/media?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch Instagram media");
    }

    const result = await response.json();

    return {
        data: result.data,
        nextCursor: result.paging?.cursors?.after ?? null,
    };
}

// export type InstagramMedia = {
//     id: string;
//     caption?: string;
//     media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
//     media_url: string;
//     thumbnail_url?: string;
//     permalink: string;
//     timestamp: string;
// };

// // export type InstagramMediaResult = {
// //     data: InstagramMedia[];
// //     nextCursor: string | null;
// // };

// export type InstagramMediaResponse = {
//     data: InstagramMedia[];
//     paging?: {
//         cursors?: {
//             before?: string;
//             after?: string;
//         };
//         next?: string;
//     };
// };

// type Props = {
//     after?: string,
//     limit?: string,
// }
// export async function getInstagramMedia({
//     after,
//     limit="12",
// }: Props): Promise<InstagramMediaResponse> {
//     const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;

//     if (!accessToken) {
//         throw new Error("INSTAGRAM_ACCESS_TOKEN is not defined");
//     }

//     const params = new URLSearchParams({
//         fields: [
//             "id",
//             "caption",
//             "media_type",
//             "media_url",
//             "thumbnail_url",
//             "permalink",
//             "timestamp",
//         ].join(","),
//         access_token: accessToken,
//         limit,
//     });

//     if (after) {
//         params.set("after", after);
//     }

//     const response = await fetch(
//         `https://graph.instagram.com/me/media?${params.toString()}`
//         // 自動間隔フェッチ用
//         // {
//         //     next: {
//         //         revalidate: 300,
//         //     },
//         // }
//     );

//     if (!response.ok) {
//         const body = await response.text();

//         console.error("Instagram API Error:", body);

//         throw new Error("Failed to fetch Instagram media");
//     }

//     const result: InstagramMediaResponse = await response.json();

//     return result;
//     // return result.data;
// }
