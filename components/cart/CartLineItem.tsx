"use client";

import { useTransition } from "react";
import { X } from "lucide-react";
import { formatLKR } from "@/lib/utils/format";
import { updateCartItemQuantity, removeCartItem } from "@/lib/actions/cart";

export function CartLineItem({ item }: { item: any }) {
  const [isPending, startTransition] = useTransition();
  const image = item.product?.images?.find((i: any) => i.is_primary) ?? item.product?.images?.[0];

  return (
    <div className="flex gap-4 rounded-2xl border border-border bg-surface p-4">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image.url} alt="" className="h-full w-full object-cover" />
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold">{item.product?.name}</p>
            <p className="text-xs text-muted-foreground">SKU: {item.product?.sku}</p>
          </div>
          <button
            aria-label="Remove"
            disabled={isPending}
            onClick={() => startTransition(() => removeCartItem(item.id))}
            className="text-muted-foreground hover:text-danger"
          >
            <X size={16} />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center rounded-lg border border-border">
            <button
              className="px-2.5 py-1 text-sm"
              disabled={isPending}
              onClick={() => startTransition(() => updateCartItemQuantity(item.id, item.quantity - 1))}
            >
              −
            </button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button
              className="px-2.5 py-1 text-sm"
              disabled={isPending}
              onClick={() => startTransition(() => updateCartItemQuantity(item.id, item.quantity + 1))}
            >
              +
            </button>
          </div>
          <p className="text-sm font-semibold">{formatLKR((item.product?.price ?? 0) * item.quantity)}</p>
        </div>
      </div>
    </div>
  );
}
