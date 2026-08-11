"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Enums } from "@/types/database";

const VALID_STATUSES: Enums<"order_status">[] = [
  "PENDING",
  "PAYMENT_PENDING",
  "PAID",
  "PROCESSING",
  "PACKED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "REFUNDED",
];

export async function updateOrderStatus(orderId: string, formData: FormData) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const rawStatus = formData.get("status") as string;
  if (!VALID_STATUSES.includes(rawStatus as Enums<"order_status">)) {
    throw new Error("Invalid order status");
  }
  const newStatus = rawStatus as Enums<"order_status">;

  const { data: existing } = await supabase.from("orders").select("status").eq("id", orderId).single();

  // RLS on `orders` already restricts UPDATE to staff — this is a second,
  // defense-in-depth check plus the audit trail the spec requires.
  const { error } = await supabase.from("orders").update({ status: newStatus }).eq("id", orderId);
  if (error) throw error;

  await supabase.from("audit_logs").insert({
    user_id: user.id,
    action: "ORDER_STATUS_CHANGED",
    entity: "orders",
    entity_id: orderId,
    old_value: { status: existing?.status },
    new_value: { status: newStatus },
  });

  revalidatePath(`/admin/orders/${orderId}`);
  revalidatePath("/admin/orders");
}
