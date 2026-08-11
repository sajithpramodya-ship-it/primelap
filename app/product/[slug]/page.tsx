import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/data/products";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatLKR, conditionLabel, conditionDescription } from "@/lib/utils/format";
import { CheckCircle2 } from "lucide-react";
import { AddToCartForm } from "@/components/cart/AddToCartForm";
import { productJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { StockAlertForm } from "@/components/products/StockAlertForm";
import { FinancingCalculator } from "@/components/products/FinancingCalculator";
import { ProductCard } from "@/components/products/ProductCard";
import { TrackRecentlyViewed, RecentlyViewedSection } from "@/components/products/RecentlyViewed";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.seo_title ?? product.name,
    description: product.seo_description ?? product.short_description ?? undefined,
    openGraph: { title: product.name, images: product.images?.[0]?.url ? [product.images[0].url] : [] },
  };
}

const INSPECTION_FIELDS: [string, string][] = [
  ["display_status", "Display"],
  ["keyboard_status", "Keyboard"],
  ["touchpad_status", "Touchpad"],
  ["wifi_status", "Wi-Fi"],
  ["bluetooth_status", "Bluetooth"],
  ["usb_ports_status", "USB Ports"],
  ["hdmi_status", "HDMI"],
  ["camera_status", "Camera"],
  ["speakers_status", "Speakers"],
  ["ssd_health", "SSD Health"],
  ["battery_status", "Battery"],
  ["thermals_status", "Thermals"],
];

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const relatedProducts = await getRelatedProducts(product.id, product.category_id, product.brand_id);

  const inspection = product.inspection?.[0];
  const stock = product.inventory?.[0]?.quantity_available ?? 0;
  const specs = [
    ["Processor", product.processor],
    ["Generation", product.processor_generation],
    ["RAM", product.ram],
    ["Storage", product.storage],
    ["Display", product.display],
    ["Graphics", product.graphics],
    ["Battery Health", product.battery_health],
    ["Warranty", `${product.warranty_months} months`],
  ].filter(([, v]) => v);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-28 md:px-6 md:pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: process.env.NEXT_PUBLIC_SITE_URL || "/" },
              { name: "Shop", url: `${process.env.NEXT_PUBLIC_SITE_URL || ""}/shop` },
              { name: product.name, url: `${process.env.NEXT_PUBLIC_SITE_URL || ""}/product/${product.slug}` },
            ])
          ),
        }}
      />
      <div className="grid gap-10 md:grid-cols-2">
        <TrackRecentlyViewed productId={product.id} />
        {/* GALLERY */}
        <div>
          <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
            {product.images?.[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.images[0].url}
                alt={product.images[0].alt_text ?? product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                No image
              </div>
            )}
          </div>
          {product.images && product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-5 gap-3">
              {product.images.slice(1, 6).map((img) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={img.id}
                  src={img.url}
                  alt={img.alt_text ?? ""}
                  className="aspect-square rounded-lg border border-border object-cover"
                />
              ))}
            </div>
          )}
        </div>

        {/* INFO */}
        <div>
          <span className="text-xs font-medium uppercase text-muted-foreground">
            {product.brand?.name}
          </span>
          <h1 className="mt-1 text-2xl font-bold md:text-3xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-2">
            <Badge>{conditionLabel(product.condition)}</Badge>
            {inspection?.overall_score && (
              <Badge className="border-primary/40 text-primary">
                {inspection.overall_score}% Inspection Score
              </Badge>
            )}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{conditionDescription(product.condition)}</p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold">{formatLKR(product.price)}</span>
            {product.compare_at_price && product.compare_at_price > product.price && (
              <span className="text-muted-foreground line-through">
                {formatLKR(product.compare_at_price)}
              </span>
            )}
          </div>
          <p className={`mt-1 text-sm ${stock > 0 ? "text-success" : "text-danger"}`}>
            {stock > 0 ? `In stock — ${stock} available` : "Out of stock"}
          </p>

          {stock > 0 && (
            <div className="mt-4">
              <FinancingCalculator price={product.price} />
            </div>
          )}

          <div className="mt-6 hidden md:block">
            {stock > 0 ? (
              <AddToCartForm productId={product.id} inStock={stock > 0} />
            ) : (
              <div>
                <p className="mb-2 text-sm font-medium">Get notified when this is back in stock</p>
                <StockAlertForm productId={product.id} />
              </div>
            )}
          </div>

          {product.short_description && (
            <p className="mt-6 text-sm text-muted-foreground">{product.short_description}</p>
          )}

          {/* SPECS */}
          {specs.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-3 font-semibold">Specifications</h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex justify-between border-b border-border pb-2">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* INSPECTION REPORT */}
      {inspection && (
        <section className="mt-16 rounded-2xl border border-border bg-surface p-6 md:p-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">PRIME LAP Inspection Report</h2>
            {inspection.overall_score && (
              <span className="text-2xl font-bold text-primary">{inspection.overall_score}%</span>
            )}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 md:grid-cols-3">
            {INSPECTION_FIELDS.map(([key, label]) => {
              const value = (inspection as any)[key];
              if (!value) return null;
              return (
                <div key={key} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="flex items-center gap-1.5 font-medium text-success">
                    <CheckCircle2 size={14} />
                    {value}
                  </span>
                </div>
              );
            })}
          </div>
          {inspection.notes && (
            <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
              {inspection.notes}
            </p>
          )}
        </section>
      )}

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-border pt-16">
          <h2 className="mb-6 text-xl font-bold">You Might Also Like</h2>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {relatedProducts.map((p: any) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* MOBILE STICKY PURCHASE BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background p-4 md:hidden">
        {stock > 0 ? (
          <AddToCartForm productId={product.id} inStock={stock > 0} compact />
        ) : (
          <StockAlertForm productId={product.id} />
        )}
      </div>
    </div>
  );
}
