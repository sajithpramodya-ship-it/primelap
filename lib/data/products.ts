import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

export interface ProductDetail extends Tables<"products"> {
  brand: Pick<Tables<"brands">, "id" | "name" | "slug" | "logo_url"> | null;
  category: Pick<Tables<"categories">, "id" | "name" | "slug"> | null;
  images: Tables<"product_images">[];
  inspection: Tables<"product_inspections">[];
  inventory: Pick<Tables<"inventory">, "quantity_available" | "quantity_reserved">[];
}

export type ProductWithRelations = Awaited<ReturnType<typeof getProductBySlug>>;

const PRODUCT_SELECT = `
  *,
  brand:brands(id,name,slug,logo_url),
  category:categories(id,name,slug),
  images:product_images(id,url,alt_text,is_primary,sort_order),
  inspection:product_inspections(*),
  inventory:inventory(quantity_available,quantity_reserved)
`;

export async function getFeaturedProducts(limit = 8) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", "PUBLISHED")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

export async function getNewArrivals(limit = 8) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", "PUBLISHED")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

export interface ProductFilters {
  brand?: string[];
  category?: string;
  condition?: string[];
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sort?: "newest" | "price_asc" | "price_desc" | "featured";
  page?: number;
  pageSize?: number;
}

export async function listProducts(filters: ProductFilters = {}) {
  const supabase = createClient();
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 12;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from("products")
    .select(PRODUCT_SELECT, { count: "exact" })
    .eq("status", "PUBLISHED");

  if (filters.category) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", filters.category)
      .single();
    if (cat) query = query.eq("category_id", cat.id);
  }
  if (filters.brand?.length) query = query.in("brand_id", filters.brand);
  if (filters.condition?.length) query = query.in("condition", filters.condition);
  if (filters.minPrice) query = query.gte("price", filters.minPrice);
  if (filters.maxPrice) query = query.lte("price", filters.maxPrice);
  if (filters.search) query = query.ilike("name", `%${filters.search}%`);

  switch (filters.sort) {
    case "price_asc":
      query = query.order("price", { ascending: true });
      break;
    case "price_desc":
      query = query.order("price", { ascending: false });
      break;
    case "featured":
      query = query.order("is_featured", { ascending: false });
      break;
    default:
      query = query.order("created_at", { ascending: false });
  }

  const { data, error, count } = await query.range(from, to);
  if (error) throw error;
  return { products: data, total: count ?? 0, page, pageSize };
}

export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .eq("status", "PUBLISHED")
    .maybeSingle();
  if (error) throw error;
  return data as unknown as ProductDetail | null;
}

export async function getBrands() {
  const supabase = createClient();
  const { data, error } = await supabase.from("brands").select("*").eq("is_active", true).order("name");
  if (error) throw error;
  return data;
}

export async function getCategories() {
  const supabase = createClient();
  const { data, error } = await supabase.from("categories").select("*").eq("is_active", true);
  if (error) throw error;
  return data;
}

export async function getRelatedProducts(
  productId: string,
  categoryId: string | null,
  brandId: string | null,
  limit = 4
) {
  const supabase = createClient();
  let query = supabase
    .from("products")
    .select(
      "*, brand:brands(id,name,slug,logo_url), images:product_images(id,url,alt_text,is_primary,sort_order), inventory:inventory(quantity_available,quantity_reserved)"
    )
    .eq("status", "PUBLISHED")
    .neq("id", productId)
    .limit(limit);

  // Prefer same category, fall back to same brand if not enough category matches.
  if (categoryId) query = query.eq("category_id", categoryId);
  else if (brandId) query = query.eq("brand_id", brandId);

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function getProductsByIds(ids: string[]) {
  if (ids.length === 0) return [];
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "*, brand:brands(id,name,slug,logo_url), images:product_images(id,url,alt_text,is_primary,sort_order), inventory:inventory(quantity_available,quantity_reserved)"
    )
    .eq("status", "PUBLISHED")
    .in("id", ids);
  if (error) throw error;
  return data ?? [];
}

export async function searchProductSuggestions(query: string, limit = 6) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, name, slug, price, images:product_images(url,is_primary)")
    .eq("status", "PUBLISHED")
    .ilike("name", `%${query}%`)
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}
