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
 * Card (hosted checkout) — STATUS: NOT CONFIGURED.
 *
 * No specific card gateway (Stripe, PayHere, LankaQR, etc.) or credentials
 * were specified, so no endpoints are invented. Card details themselves
 * must NEVER touch this server — only a hosted/tokenized checkout flow
 * from a real PCI-DSS compliant gateway is acceptable here. Once a gateway
 * is chosen and PAYMENT_GATEWAY_API_KEY / SECRET / WEBHOOK_SECRET are set,
 * implement each method against that gateway's real hosted-checkout API.
 */
export class CardProvider implements PaymentProvider {
  readonly id = "card" as const;
  readonly name = "Card Payment";

  get isConfigured(): boolean {
    return Boolean(
      process.env.PAYMENT_GATEWAY_API_KEY &&
        process.env.PAYMENT_GATEWAY_SECRET &&
        process.env.PAYMENT_WEBHOOK_SECRET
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
