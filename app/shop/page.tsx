import { listProducts, getBrands } from "@/lib/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import Link from "next/link";

export const metadata = { title: "Shop All Laptops" };

interface ShopPageProps {
  searchParams: {
    brand?: string;
    condition?: string;
    sort?: string;
    page?: string;
    q?: string;
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const page = Number(searchParams.page ?? 1);
  const [{ products, total, pageSize }, brands] = await Promise.all([
    listProducts({
      brand: searchParams.brand ? [searchParams.brand] : undefined,
      condition: searchParams.condition ? [searchParams.condition] : undefined,
      sort: (searchParams.sort as any) ?? "newest",
      search: searchParams.q,
      page,
    }),
    getBrands(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-2xl font-bold">Shop All Laptops</h1>
      <p className="mt-1 text-sm text-muted-foreground">{total} laptops available</p>

      <div className="mt-8 grid gap-8 md:grid-cols-[220px_1fr]">
        {/* FILTERS */}
        <aside className="space-y-6">
          <div>
            <h3 className="mb-3 text-sm font-semibold">Brand</h3>
            <ul className="space-y-2">
              {brands?.map((b) => (
                <li key={b.id}>
                  <Link
                    href={`/shop?brand=${b.id}`}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold">Condition</h3>
            <ul className="space-y-2">
              {["PRIME_A_PLUS", "PRIME_A", "PRIME_B", "PRIME_C"].map((c) => (
                <li key={c}>
                  <Link
                    href={`/shop?condition=${c}`}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {c.replace(/_/g, " ")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* RESULTS */}
        <div>
          <div className="mb-4 flex justify-end gap-2 text-sm">
            {[
              { v: "newest", label: "Newest" },
              { v: "price_asc", label: "Price: Low to High" },
              { v: "price_desc", label: "Price: High to Low" },
            ].map((s) => (
              <Link
                key={s.v}
                href={`/shop?sort=${s.v}`}
                className="rounded-lg border border-border px-3 py-1.5 text-muted-foreground hover:text-foreground"
              >
                {s.label}
              </Link>
            ))}
          </div>

          {products && products.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p.id} product={p as any} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border p-12 text-center text-muted-foreground">
              No products found. Try adjusting your filters.
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <Link
                  key={i}
                  href={`/shop?page=${i + 1}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border border-border text-sm ${
                    page === i + 1 ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                  }`}
                >
                  {i + 1}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
