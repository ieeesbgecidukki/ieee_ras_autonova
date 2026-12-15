import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const folderId = request.nextUrl.searchParams.get("folderId");

  if (!folderId || !/^[a-zA-Z0-9_-]+$/.test(folderId)) {
    return NextResponse.json(
      { error: "Invalid or missing folderId" },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(
      `https://drive.google.com/embeddedfolderview?id=${folderId}#grid`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
        },
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) {
      return NextResponse.json({ files: [], method: "scraper" });
    }

    const html = await res.text();
    const matches = Array.from(
      html.matchAll(/id="entry-([a-zA-Z0-9_-]+)"/g)
    ).map((m) => m[1]);

    const uniqueIds = Array.from(new Set(matches));
    const files = uniqueIds.map((id, index) => ({
      id,
      name: `Photo ${index + 1}`,
      src: `https://lh3.googleusercontent.com/d/${id}`,
      alt: `Google Drive Photo ${index + 1}`,
    }));

    return NextResponse.json({ files, method: "scraper" });
  } catch {
    return NextResponse.json({ files: [], method: "scraper" });
  }
}
