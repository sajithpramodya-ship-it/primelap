"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { productSchema } from "@/lib/validation/product";

function formToObject(formData: FormData) {
  return {
    name: formData.get("name"),
    slug: formData.get("slug"),
    sku: formData.get("sku"),
    brandId: formData.get("brandId") || undefined,
    categoryId: formData.get("categoryId") || undefined,
    price: formData.get("price"),
    compareAtPrice: formData.get("compareAtPrice") || undefined,
    condition: formData.get("condition"),
    warrantyMonths: formData.get("warrantyMonths") || 6,
    processor: formData.get("processor") || undefined,
    processorGeneration: formData.get("processorGeneration") || undefined,
    ram: formData.get("ram") || undefined,
    storage: formData.get("storage") || undefined,
    display: formData.get("display") || undefined,
    graphics: formData.get("graphics") || undefined,
    batteryHealth: formData.get("batteryHealth") || undefined,
    shortDescription: formData.get("shortDescription") || undefined,
    description: formData.get("description") || undefined,
    status: formData.get("status") || "DRAFT",
    quantityAvailable: formData.get("quantityAvailable") || 0,
  };
}

export async function createProduct(formData: FormData) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const parsed = productSchema.safeParse(formToObject(formData));
  if (!parsed.success) {
    throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  }
  const input = parsed.data;

  const { data: product, error } = await supabase
    .from("products")
    .insert({
      name: input.name,
      slug: input.slug,
      sku: input.sku,
      brand_id: input.brandId || null,
      category_id: input.categoryId || null,
      price: input.price,
      compare_at_price: input.compareAtPrice || null,
      condition: input.condition,
      warranty_months: input.warrantyMonths,
      processor: input.processor,
      processor_generation: input.processorGeneration,
      ram: input.ram,
      storage: input.storage,
      display: input.display,
      graphics: input.graphics,
      battery_health: input.batteryHealth,
      short_description: input.shortDescription,
      description: input.description,
      status: input.status,
      created_by: user.id,
      updated_by: user.id,
    })
    .select("id")
    .single();
  if (error) throw error;

  await supabase.from("inventory").insert({
    product_id: product.id,
    quantity_available: input.quantityAvailable,
  });

  await supabase.from("product_inspections").insert({ product_id: product.id });

  await supabase.from("audit_logs").insert({
    user_id: user.id,
    action: "PRODUCT_CREATED",
    entity: "products",
    entity_id: product.id,
    new_value: input,
  });

  revalidatePath("/admin/products");
  redirect(`/admin/products/${product.id}`);
}

export async function updateProduct(productId: string, formData: FormData) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const parsed = productSchema.safeParse(formToObject(formData));
  if (!parsed.success) {
    throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  }
  const input = parsed.data;

  const { data: before } = await supabase.from("products").select("price").eq("id", productId).single();

  const { error } = await supabase
    .from("products")
    .update({
      name: input.name,
      slug: input.slug,
      sku: input.sku,
      brand_id: input.brandId || null,
      category_id: input.categoryId || null,
      price: input.price,
      compare_at_price: input.compareAtPrice || null,
      condition: input.condition,
      warranty_months: input.warrantyMonths,
      processor: input.processor,
      processor_generation: input.processorGeneration,
      ram: input.ram,
      storage: input.storage,
      display: input.display,
      graphics: input.graphics,
      battery_health: input.batteryHealth,
      short_description: input.shortDescription,
      description: input.description,
      status: input.status,
      updated_by: user.id,
      updated_at: new Date().toISOString(),
    })
    .eq("id", productId);
  if (error) throw error;

  await supabase
    .from("inventory")
    .update({ quantity_available: input.quantityAvailable })
    .eq("product_id", productId);

  if (before && Number(before.price) !== input.price) {
    await supabase.from("audit_logs").insert({
      user_id: user.id,
      action: "PRICE_CHANGED",
      entity: "products",
      entity_id: productId,
      old_value: { price: before.price },
      new_value: { price: input.price },
    });
  }

  await supabase.from("audit_logs").insert({
    user_id: user.id,
    action: "PRODUCT_UPDATED",
    entity: "products",
    entity_id: productId,
    new_value: input,
  });

  revalidatePath(`/admin/products/${productId}`);
  revalidatePath("/admin/products");
}

export async function addProductImage(productId: string, formData: FormData) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const url = (formData.get("imageUrl") as string)?.trim();
  if (!url) throw new Error("Image URL is required");
  try {
    new URL(url);
  } catch {
    throw new Error("Enter a valid image URL (must start with https://)");
  }

  const { data: existing } = await supabase
    .from("product_images")
    .select("id")
    .eq("product_id", productId);
  const isFirst = !existing || existing.length === 0;

  const { error } = await supabase.from("product_images").insert({
    product_id: productId,
    url,
    is_primary: isFirst,
    sort_order: existing?.length ?? 0,
  });
  if (error) throw error;

  revalidatePath(`/admin/products/${productId}`);
}

export async function removeProductImage(productId: string, imageId: string) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  await supabase.from("product_images").delete().eq("id", imageId);
  revalidatePath(`/admin/products/${productId}`);
}

export async function setPrimaryImage(productId: string, imageId: string) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  await supabase.from("product_images").update({ is_primary: false }).eq("product_id", productId);
  await supabase.from("product_images").update({ is_primary: true }).eq("id", imageId);
  revalidatePath(`/admin/products/${productId}`);
}
