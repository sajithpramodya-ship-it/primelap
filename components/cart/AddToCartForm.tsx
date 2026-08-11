"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { addToCart } from "@/lib/actions/cart";

export function AddToCartForm({
  productId,
  inStock,
  compact = false,
}: {
  productId: string;
  inStock: boolean;
  compact?: boolean;
}) {
  const [qty, setQty] = useState(1);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleAdd = (buyNow = false) => {
    startTransition(async () => {
      await addToCart(productId, qty);
      if (buyNow) router.push("/checkout");
      else router.refresh();
    });
  };

  return (
    <div className={compact ? "flex gap-2" : "space-y-3"}>
      {!compact && (
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-lg border border-border">
            <button
              className="px-3 py-2 text-sm"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center text-sm">{qty}</span>
            <button
              className="px-3 py-2 text-sm"
              onClick={() => setQty((q) => q + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>
      )}
      <div className="flex gap-3">
        <Button
          className="flex-1"
          variant="secondary"
          disabled={!inStock || isPending}
          onClick={() => handleAdd(false)}
        >
          Add to Cart
        </Button>
        <Button className="flex-1" disabled={!inStock || isPending} onClick={() => handleAdd(true)}>
          Buy Now
        </Button>
      </div>
    </div>
  );
}
