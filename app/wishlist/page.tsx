import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/Button";

export default async function WishlistPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center md:px-6">
        <h1 className="text-2xl font-bold">Sign in to view your wishlist</h1>
        <Link href="/login" className="mt-6 inline-block">
          <Button>Sign In</Button>
        </Link>
      </div>
    );
  }

  const { data: wishlist } = await supabase
    .from("wishlists")
    .select("id, items:wishlist_items(product:products(*, brand:brands(*), images:product_images(*), inventory:inventory(*)))")
    .eq("user_id", user.id)
    .maybeSingle();

  const products = wishlist?.items?.map((i: any) => i.product).filter(Boolean) ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-2xl font-bold">Your Wishlist</h1>
      {products.length === 0 ? (
        <p className="mt-6 text-muted-foreground">No items saved yet.</p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
          {products.map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
