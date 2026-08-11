"use server";

import { createClient } from "@/lib/supabase/server";

export async function requestStockAlert(productId: string, email: string) {
  if (!email || !email.includes("@")) {
    return { success: false, error: "Enter a valid email address." };
  }
  const supabase = createClient();
  const { error } = await supabase
    .from("stock_alerts")
    .insert({ product_id: productId, email: email.trim().toLowerCase() });

  // Unique constraint violation just means they already signed up — treat as success.
  if (error && !error.message.includes("duplicate")) {
    return { success: false, error: "Something went wrong. Please try again." };
  }
  return { success: true };
}
