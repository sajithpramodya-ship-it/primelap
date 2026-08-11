import { listProducts } from "@/lib/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = { title: "Business Laptops" };

export default async function BusinessCollectionPage() {
  const { products, total } = await listProducts({ category: "business", pageSize: 24 });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-2xl font-bold">Business Laptops</h1>
      <p className="mt-1 text-sm text-muted-foreground">{total} laptops available</p>
      {products && products.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p as any} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-border p-12 text-center text-muted-foreground">
          No business laptops published yet.
        </div>
      )}
    </div>
  );
}
