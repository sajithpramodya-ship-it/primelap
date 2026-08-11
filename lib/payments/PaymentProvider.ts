import "server-only";

export type PaymentProviderId = "card" | "cod" | "koko" | "mintpay";

export type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "SUCCEEDED"
  | "FAILED"
  | "REFUNDED"
  | "CANCELLED";

export interface CreatePaymentInput {
  orderId: string;
  orderNumber: string;
  amount: number;
  currency: "LKR";
  customerEmail: string;
  customerPhone: string;
  returnUrl: string;
}

export interface CreatePaymentResult {
  /** Where to send the customer next. For hosted-checkout providers this is
   *  the provider's payment page. For COD, this is the confirmation page. */
  redirectUrl: string;
  /** Provider-side reference for this payment attempt, if one exists yet. */
  providerReference?: string;
  status: PaymentStatus;
}

export interface VerifyPaymentResult {
  status: PaymentStatus;
  providerReference?: string;
  raw?: unknown;
}

export interface WebhookVerificationResult {
  valid: boolean;
  event?: unknown;
}

/**
 * Every payment method (Card, COD, KOKO, Mintpay, and anything added later)
 * implements this interface. Checkout, order confirmation, and the admin
 * payments screen only ever talk to `PaymentProvider` — never to a specific
 * gateway's SDK directly. That's what lets a new provider be added later
 * without touching checkout.
 */
export interface PaymentProvider {
  readonly id: PaymentProviderId;
  readonly name: string;
  /** True only when real API credentials are present in the environment. */
  readonly isConfigured: boolean;

  createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult>;
  verifyPayment(providerReference: string): Promise<VerifyPaymentResult>;
  getPaymentStatus(providerReference: string): Promise<PaymentStatus>;
  /** Validates a webhook request's signature and parses its payload. Must
   *  NEVER trust an unverified payload. */
  handleWebhook(rawBody: string, headers: Headers): Promise<WebhookVerificationResult>;
  refundPayment(providerReference: string, amount: number): Promise<{ success: boolean; reference?: string }>;
  cancelPayment(providerReference: string): Promise<{ success: boolean }>;
}

export class NotConfiguredError extends Error {
  constructor(provider: string) {
    super(
      `Payment provider "${provider}" is NOT CONFIGURED. Official API credentials/documentation ` +
        `have not been provided, so this integration is a scaffold only — see docs/PAYMENTS.md.`
    );
    this.name = "NotConfiguredError";
  }
}
