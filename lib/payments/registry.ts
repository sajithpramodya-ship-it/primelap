import "server-only";
import type { PaymentProvider, PaymentProviderId } from "./PaymentProvider";
import { CardProvider } from "./providers/card/CardProvider";
import { CodProvider } from "./providers/cod/CodProvider";
import { KokoProvider } from "./providers/koko/KokoProvider";
import { MintpayProvider } from "./providers/mintpay/MintpayProvider";

const providers: Record<PaymentProviderId, PaymentProvider> = {
  card: new CardProvider(),
  cod: new CodProvider(),
  koko: new KokoProvider(),
  mintpay: new MintpayProvider(),
};

export function getPaymentProvider(id: PaymentProviderId): PaymentProvider {
  const provider = providers[id];
  if (!provider) throw new Error(`Unknown payment provider: ${id}`);
  return provider;
}

export function listPaymentProviders(): PaymentProvider[] {
  return Object.values(providers);
}
