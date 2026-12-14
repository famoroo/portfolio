import { NextRequest, NextResponse } from "next/server";

import { getInstagramMedia } from "@/lib/instagram";

export async function GET(request: NextRequest) {
    const after = request.nextUrl.searchParams.get("after");
    if(!after) return;

    const result = await getInstagramMedia(
        after ?? undefined
    );

    return NextResponse.json(result);
}
