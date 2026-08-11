"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";

const STORAGE_KEY = "primelap-recently-viewed";
const MAX_ITEMS = 8;

export function TrackRecentlyViewed({ productId }: { productId: string }) {
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as string[];
      const updated = [productId, ...stored.filter((id) => id !== productId)].slice(0, MAX_ITEMS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // localStorage unavailable — recently viewed just won't persist, non-critical.
    }
  }, [productId]);

  return null;
}

export function RecentlyViewedSection({ excludeProductId }: { excludeProductId?: string }) {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as string[];
      const ids = stored.filter((id) => id !== excludeProductId);
      if (ids.length === 0) return;

      fetch("/api/products/by-ids", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids }),
      })
        .then((res) => res.json())
        .then((json) => setProducts(json.products ?? []));
    } catch {
      // ignore
    }
  }, [excludeProductId]);

  if (products.length === 0) return null;

  return (
    <section className="border-t border-border py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-6 text-xl font-bold">Recently Viewed</h2>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
