"use client";

import {
    // Button,
    // Card,
    // CardActionArea,
    // CardMedia,
    Container,
    Paper,
    // Stack,
} from "@mui/material";
// import Image from "next/image";

import { type InstagramMedia } from "@/lib/instagram";

import PageTitle from "@/components/PageTitle";
import InstagramFeed from "@/components/InstagramFeed";

type Props = {
    posts: InstagramMedia[],
    cursor: string | null;
}
export default function ClientPageForInstagram({
    posts,
    cursor
}: Props) {

    // const src = (post: InstagramMedia) => {
    //     return post.media_type === "VIDEO"
    //         ? post.thumbnail_url!
    //         : post.media_url
    // }

    return (
        <Container
            maxWidth="lg"
            sx={{
                paddingTop: "100px",
            }}
        >
            <PageTitle
                title="INSTAGRAM"
                subtitle="インスタ"
            />

            <Paper
                variant="outlined"
                sx={{ py: 4, m: 1 }}
            >
                <Container
                    maxWidth="lg"
                >
                    <InstagramFeed
                        initialData={posts}
                        initialCursor={cursor}
                    />

                    {/* <Stack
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
                                    <Image
                                        src={
                                            post.media_type === "VIDEO"
                                                ? post.thumbnail_url!
                                                : post.media_url
                                        }
                                        alt={post.caption ?? "Instagram post"}
                                        width={400}
                                        height={400}
                                        style={{
                                            width: "100%",
                                            height: "auto",
                                            aspectRatio: "1 / 1",
                                            objectFit: "cover",
                                        }}
                                    />
                                </CardActionArea>
                            </Card>
                        ))}
                    </Stack>
                    <Button
                        onClick={loadMore}
                    >
                        もっと読み込む
                    </Button> */}
                </Container>
            </Paper>
        </Container>
    );
}
