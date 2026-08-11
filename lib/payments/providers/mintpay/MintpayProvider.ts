import "server-only";
import type {
  PaymentProvider,
  CreatePaymentResult,
  VerifyPaymentResult,
  PaymentStatus,
  WebhookVerificationResult,
} from "../../PaymentProvider";
import { NotConfiguredError } from "../../PaymentProvider";

/**
 * MINTPAY — STATUS: NOT CONFIGURED.
 *
 * No official MINTPAY merchant API documentation or credentials were supplied,
 * so no API endpoints, request/response shapes, or signature schemes are
 * invented here. This class exists purely as an architectural slot: once
 * MINTPAY_API_KEY / MINTPAY_API_SECRET / MINTPAY_WEBHOOK_SECRET are set AND official
 * API docs are available, implement each method below against the real
 * MINTPAY merchant API — no other file in the app needs to change.
 */
export class MintpayProvider implements PaymentProvider {
  readonly id = "mintpay" as const;
  readonly name = "Mintpay / YMint Pay";

  get isConfigured(): boolean {
    return Boolean(
      process.env.MINTPAY_API_KEY &&
        process.env.MINTPAY_API_SECRET &&
        process.env.MINTPAY_WEBHOOK_SECRET
    );
  }

  async createPayment(): Promise<CreatePaymentResult> {
    throw new NotConfiguredError(this.name);
  }

  async verifyPayment(): Promise<VerifyPaymentResult> {
    throw new NotConfiguredError(this.name);
  }

  async getPaymentStatus(): Promise<PaymentStatus> {
    throw new NotConfiguredError(this.name);
  }

  async handleWebhook(): Promise<WebhookVerificationResult> {
    throw new NotConfiguredError(this.name);
  }

  async refundPayment(): Promise<{ success: boolean }> {
    throw new NotConfiguredError(this.name);
  }

  async cancelPayment(): Promise<{ success: boolean }> {
    throw new NotConfiguredError(this.name);
  }
}
