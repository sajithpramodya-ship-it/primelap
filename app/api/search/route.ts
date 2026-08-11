import { NextResponse } from "next/server";
import { searchProductSuggestions } from "@/lib/data/products";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();
  if (!q || q.length < 2) return NextResponse.json({ results: [] });

  const results = await searchProductSuggestions(q);
  return NextResponse.json({ results });
}
