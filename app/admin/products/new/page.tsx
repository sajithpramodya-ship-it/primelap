import { createClient } from "@/lib/supabase/server";
import { createProduct } from "@/lib/actions/admin-products";
import { ProductFormFields } from "@/components/admin/ProductFormFields";
import { Button } from "@/components/ui/Button";

export default async function NewProductPage() {
  const supabase = createClient();
  const [{ data: brands }, { data: categories }] = await Promise.all([
    supabase.from("brands").select("*").order("name"),
    supabase.from("categories").select("*").order("name"),
  ]);

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold">New Product</h1>
      <form action={createProduct} className="mt-8 max-w-3xl space-y-8">
        <ProductFormFields brands={brands ?? []} categories={categories ?? []} />
        <Button type="submit">Create Product</Button>
      </form>
    </div>
  );
}
