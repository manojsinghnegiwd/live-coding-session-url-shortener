import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function GET(_: NextRequest, { params }: { params: { slug: string } }) {
    const { slug } = params;

    const url = await prisma.url.findUnique({
        where: {
            slug
        }
    })

    if (!url) {
        return NextResponse.json({ error: "URL not found" }, { status: 404 });
    }

    return NextResponse.redirect(url.url, { status: 302 });
}