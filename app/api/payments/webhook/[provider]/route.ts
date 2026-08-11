import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPaymentProvider } from "@/lib/payments/registry";
import type { PaymentProviderId } from "@/lib/payments/PaymentProvider";
import type { Enums } from "@/types/database";

const VALID_PROVIDERS: PaymentProviderId[] = ["card", "cod", "koko", "mintpay"];
const PAYMENT_METHOD_MAP: Record<PaymentProviderId, Enums<"payment_method">> = {
  card: "CARD",
  cod: "COD",
  koko: "KOKO",
  mintpay: "MINTPAY",
};

export async function POST(request: Request, { params }: { params: { provider: string } }) {
  const providerId = params.provider as PaymentProviderId;
  if (!VALID_PROVIDERS.includes(providerId)) {
    return NextResponse.json({ error: "Unknown provider" }, { status: 404 });
  }

  const rawBody = await request.text();
  const admin = createAdminClient();

  // Log every webhook attempt before doing anything else, so we have a
  // record even if verification fails or the provider isn't configured.
  const { data: logRow } = await admin
    .from("payment_webhooks")
    .insert({
      provider: PAYMENT_METHOD_MAP[providerId],
      payload: safeJsonParse(rawBody),
      signature_valid: false,
      processed: false,
    })
    .select("id")
    .single();

  const provider = getPaymentProvider(providerId);
  if (!provider.isConfigured) {
    return NextResponse.json(
      { error: `${provider.name} is not configured — webhook received but not processed.` },
      { status: 501 }
    );
  }

  try {
    const verification = await provider.handleWebhook(rawBody, request.headers);
    if (logRow) {
      await admin.from("payment_webhooks").update({ signature_valid: verification.valid }).eq("id", logRow.id);
    }
    if (!verification.valid) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    // At this point a real implementation would: extract the provider
    // reference from `verification.event`, call `provider.verifyPayment()`
    // to double-check status server-to-server (never trust the webhook body
    // alone), then update `payments`/`orders` idempotently keyed on that
    // reference so duplicate webhook deliveries don't double-process.

    if (logRow) await admin.from("payment_webhooks").update({ processed: true }).eq("id", logRow.id);
    return NextResponse.json({ received: true });
  } catch (err) {
    console.error(`[webhook:${providerId}]`, err);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}

function safeJsonParse(raw: string) {
  try {
    return JSON.parse(raw);
  } catch {
    return { raw };
  }
}
