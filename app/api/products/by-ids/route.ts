import { NextResponse } from "next/server";
import { getProductsByIds } from "@/lib/data/products";

export async function POST(request: Request) {
  const { ids } = await request.json();
  if (!Array.isArray(ids) || ids.length === 0) {
    return NextResponse.json({ products: [] });
  }
  const products = await getProductsByIds(ids.slice(0, 8));
  return NextResponse.json({ products });
}
