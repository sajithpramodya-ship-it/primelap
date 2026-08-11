import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

const STATIC_ROUTES = [
  "",
  "/shop",
  "/collections/business",
  "/collections/student",
  "/collections/premium",
  "/compare",
  "/about",
  "/quality",
  "/warranty",
  "/delivery",
  "/returns",
  "/contact",
  "/track-order",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const supabase = createClient();

  const { data: products } = await supabase
    .from("products")
    .select("slug, updated_at")
    .eq("status", "PUBLISHED");

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));

  const productEntries: MetadataRoute.Sitemap = (products ?? []).map((p) => ({
    url: `${baseUrl}/product/${p.slug}`,
    lastModified: new Date(p.updated_at),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...productEntries];
}
