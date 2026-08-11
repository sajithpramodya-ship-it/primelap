"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const CART_COOKIE = "primelap_cart_id";

async function getOrCreateCart() {
  const supabase = createClient();
  const cookieStore = cookies();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data: existing } = await supabase
      .from("carts")
      .select("id")
      .eq("user_id", user.id)
      .maybeSingle();
    if (existing) return existing.id;

    const { data: created, error } = await supabase
      .from("carts")
      .insert({ user_id: user.id })
      .select("id")
      .single();
    if (error) throw error;
    return created.id;
  }

  // Guest cart, tracked via an httpOnly cookie holding the cart row id.
  const existingCookie = cookieStore.get(CART_COOKIE)?.value;
  if (existingCookie) {
    const { data: existing } = await supabase
      .from("carts")
      .select("id")
      .eq("id", existingCookie)
      .maybeSingle();
    if (existing) return existing.id;
  }

  const { data: created, error } = await supabase.from("carts").insert({}).select("id").single();
  if (error) throw error;
  cookieStore.set(CART_COOKIE, created.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
  });
  return created.id;
}

export async function addToCart(productId: string, quantity = 1) {
  const supabase = createClient();
  const cartId = await getOrCreateCart();

  const { data: existingItem } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("cart_id", cartId)
    .eq("product_id", productId)
    .maybeSingle();

  if (existingItem) {
    await supabase
      .from("cart_items")
      .update({ quantity: existingItem.quantity + quantity })
      .eq("id", existingItem.id);
  } else {
    await supabase.from("cart_items").insert({ cart_id: cartId, product_id: productId, quantity });
  }

  revalidatePath("/cart");
}

export async function updateCartItemQuantity(itemId: string, quantity: number) {
  const supabase = createClient();
  if (quantity <= 0) {
    await supabase.from("cart_items").delete().eq("id", itemId);
  } else {
    await supabase.from("cart_items").update({ quantity }).eq("id", itemId);
  }
  revalidatePath("/cart");
}

export async function removeCartItem(itemId: string) {
  const supabase = createClient();
  await supabase.from("cart_items").delete().eq("id", itemId);
  revalidatePath("/cart");
}

export async function getCartWithItems() {
  const supabase = createClient();
  const cookieStore = cookies();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let cartId: string | null = null;
  if (user) {
    const { data } = await supabase.from("carts").select("id").eq("user_id", user.id).maybeSingle();
    cartId = data?.id ?? null;
  } else {
    cartId = cookieStore.get(CART_COOKIE)?.value ?? null;
  }
  if (!cartId) return { items: [], cartId: null };

  const { data: items, error } = await supabase
    .from("cart_items")
    .select("id, quantity, product:products(id,name,slug,price,compare_at_price,sku,images:product_images(url,is_primary))")
    .eq("cart_id", cartId);
  if (error) throw error;

  return { items: items ?? [], cartId };
}
