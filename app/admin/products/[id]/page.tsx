import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateProduct } from "@/lib/actions/admin-products";
import { ProductFormFields } from "@/components/admin/ProductFormFields";
import { ProductImages } from "@/components/admin/ProductImages";
import { Button } from "@/components/ui/Button";

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const [{ data: product }, { data: brands }, { data: categories }, { data: inventory }, { data: images }] =
    await Promise.all([
      supabase.from("products").select("*").eq("id", params.id).maybeSingle(),
      supabase.from("brands").select("*").order("name"),
      supabase.from("categories").select("*").order("name"),
      supabase.from("inventory").select("quantity_available").eq("product_id", params.id).maybeSingle(),
      supabase.from("product_images").select("*").eq("product_id", params.id),
    ]);

  if (!product) notFound();

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold">Edit Product</h1>
      <div className="mt-8 max-w-3xl">
        <ProductImages productId={product.id} images={images ?? []} />
      </div>
      <form action={updateProduct.bind(null, product.id)} className="mt-8 max-w-3xl space-y-8">
        <ProductFormFields
          product={product}
          brands={brands ?? []}
          categories={categories ?? []}
          stock={inventory?.quantity_available}
        />
        <Button type="submit">Save Changes</Button>
      </form>
    </div>
  );
}
