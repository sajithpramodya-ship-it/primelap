import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { formatLKR, conditionLabel } from "@/lib/utils/format";
import type { Tables } from "@/types/database";

type Product = Tables<"products"> & {
  brand: Pick<Tables<"brands">, "id" | "name" | "slug" | "logo_url"> | null;
  images: Pick<Tables<"product_images">, "id" | "url" | "alt_text" | "is_primary" | "sort_order">[];
  inventory: Pick<Tables<"inventory">, "quantity_available" | "quantity_reserved">[] | null;
};

export function ProductCard({ product }: { product: Product }) {
  const primaryImage =
    product.images?.find((i) => i.is_primary) ?? product.images?.[0];
  const stock = product.inventory?.[0]?.quantity_available ?? 0;
  const discount =
    product.compare_at_price && product.compare_at_price > product.price
      ? Math.round(100 - (product.price / product.compare_at_price) * 100)
      : null;

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-glow"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {primaryImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primaryImage.url}
            alt={primaryImage.alt_text ?? product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
            No image
          </div>
        )}
        {discount && (
          <span className="absolute left-3 top-3 rounded-full bg-danger px-2 py-1 text-xs font-semibold text-white">
            -{discount}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase text-muted-foreground">
            {product.brand?.name}
          </span>
          <Badge>{conditionLabel(product.condition)}</Badge>
        </div>
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug">{product.name}</h3>
        <p className="line-clamp-1 text-xs text-muted-foreground">
          {[product.processor, product.ram, product.storage].filter(Boolean).join(" · ")}
        </p>
        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <p className="text-base font-bold">{formatLKR(product.price)}</p>
            {product.compare_at_price && product.compare_at_price > product.price && (
              <p className="text-xs text-muted-foreground line-through">
                {formatLKR(product.compare_at_price)}
              </p>
            )}
          </div>
          <span className={`text-xs ${stock > 0 ? "text-success" : "text-danger"}`}>
            {stock > 0 ? "In stock" : "Out of stock"}
          </span>
        </div>
      </div>
    </Link>
  );
}
