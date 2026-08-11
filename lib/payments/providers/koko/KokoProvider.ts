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
 * KOKO — STATUS: NOT CONFIGURED.
 *
 * No official KOKO merchant API documentation or credentials were supplied,
 * so no API endpoints, request/response shapes, or signature schemes are
 * invented here. This class exists purely as an architectural slot: once
 * KOKO_API_KEY / KOKO_API_SECRET / KOKO_WEBHOOK_SECRET are set AND official
 * API docs are available, implement each method below against the real
 * KOKO merchant API — no other file in the app needs to change.
 */
export class KokoProvider implements PaymentProvider {
  readonly id = "koko" as const;
  readonly name = "KOKO";

  get isConfigured(): boolean {
    return Boolean(
      process.env.KOKO_API_KEY &&
        process.env.KOKO_API_SECRET &&
        process.env.KOKO_WEBHOOK_SECRET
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
