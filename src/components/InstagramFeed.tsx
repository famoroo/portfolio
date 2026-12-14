"use client";

import { useState } from "react";
import {
    Button,
    Card,
    CardActionArea,
    CardMedia,
    Stack,
} from "@mui/material";

import type {
    InstagramMedia,
    InstagramMediaResult,
} from "@/lib/instagram";

type Props = {
    initialData: InstagramMedia[];
    initialCursor: string | null;
};

export default function InstagramFeed({
    initialData,
    initialCursor,
}: Props) {
    const [posts, setPosts] = useState(initialData);
    const [cursor, setCursor] = useState(initialCursor);
    const [loading, setLoading] = useState(false);

    const src = (post: InstagramMedia) => {
        return post.media_type === "VIDEO"
            ? post.thumbnail_url!
            : post.media_url
    }

    const loadMore = async () => {
        if (!cursor || loading) return;

        setLoading(true);

        try {
            const response = await fetch(
                `/api/instagram?after=${encodeURIComponent(cursor)}`
            );

            if (!response.ok) {
                throw new Error("Failed to fetch");
            }

            const result: InstagramMediaResult = await response.json();

            setPosts((prev) => [
                ...prev,
                ...result.data,
            ]);

            setCursor(result.nextCursor);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Stack
                spacing={1}
                direction={"row"}
                sx={{
                    flexWrap: "wrap",
                }}
            >
                {posts.map((post) => (
                    src(post) &&
                    <Card
                        key={post.id}
                        sx={{
                            width: 400,
                            height: 400
                        }}
                    >
                        <CardActionArea
                            href={post.permalink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <CardMedia
                                component="img"
                                width="400"
                                height="400"
                                image={src(post)}
                                alt={post.caption ?? "Instagram post"}
                                sx={{ objectFit: "cover" }}
                            />
                        </CardActionArea>
                    </Card>
                ))}
            </Stack>

            {cursor && (
                <button
                    type="button"
                    onClick={loadMore}
                    disabled={loading}
                >
                    {loading
                        ? "読み込み中..."
                        : "さらに読み込む"}
                </button>
            )}
        </>
    );
}
