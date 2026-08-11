import "server-only";
import type {
  PaymentProvider,
  CreatePaymentInput,
  CreatePaymentResult,
  VerifyPaymentResult,
  PaymentStatus,
  WebhookVerificationResult,
} from "../../PaymentProvider";

/**
 * Cash on Delivery — the only provider that is fully real end-to-end,
 * since it requires no external gateway. An order paid via COD is created
 * as PAYMENT_PENDING and is only marked PAID by staff, server-side, once
 * the courier confirms cash was collected (see /admin/orders/[id]).
 */
export class CodProvider implements PaymentProvider {
  readonly id = "cod" as const;
  readonly name = "Cash on Delivery";
  readonly isConfigured = true;

  async createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult> {
    return {
      redirectUrl: `/order/confirmation?order=${input.orderNumber}`,
      status: "PENDING",
    };
  }

  async verifyPayment(): Promise<VerifyPaymentResult> {
    // COD has no external gateway to verify against — status changes are
    // driven manually by staff after physical cash collection.
    return { status: "PENDING" };
  }

  async getPaymentStatus(): Promise<PaymentStatus> {
    return "PENDING";
  }

  async handleWebhook(): Promise<WebhookVerificationResult> {
    return { valid: false };
  }

  async refundPayment(): Promise<{ success: boolean }> {
    return { success: false };
  }

  async cancelPayment(): Promise<{ success: boolean }> {
    return { success: true };
  }
}
