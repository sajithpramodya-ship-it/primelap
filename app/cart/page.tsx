import Link from "next/link";
import { getCartWithItems } from "@/lib/actions/cart";
import { formatLKR } from "@/lib/utils/format";
import { Button } from "@/components/ui/Button";
import { CartLineItem } from "@/components/cart/CartLineItem";

export const metadata = { title: "Your Cart" };

export default async function CartPage() {
  const { items } = await getCartWithItems();
  const subtotal = items.reduce((sum, item: any) => sum + (item.product?.price ?? 0) * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center md:px-6">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">Browse our laptops and add something you like.</p>
        <Link href="/shop" className="mt-6 inline-block">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-6">
      <h1 className="text-2xl font-bold">Your Cart</h1>
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {items.map((item: any) => (
            <CartLineItem key={item.id} item={item} />
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-semibold">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatLKR(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery</span>
              <span>Calculated at checkout</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between border-t border-border pt-4 font-semibold">
            <span>Total</span>
            <span>{formatLKR(subtotal)}</span>
          </div>
          <Link href="/checkout">
            <Button className="mt-6 w-full">Proceed to Checkout</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
