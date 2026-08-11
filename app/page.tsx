import Link from "next/link";
import { ShieldCheck, Truck, BadgeCheck, Cpu } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/products/ProductCard";
import { getFeaturedProducts, getNewArrivals } from "@/lib/data/products";

export default async function HomePage() {
  const [featured, newArrivals] = await Promise.all([
    getFeaturedProducts(4),
    getNewArrivals(8),
  ]);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-6 md:py-32">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              PRIME LAP
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
              Premium laptops.
              <br />
              <span className="gradient-text">Smarter choices.</span>
            </h1>
            <p className="mt-6 max-w-md text-base text-muted-foreground md:text-lg">
              Professionally inspected laptops selected for performance, reliability and value.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/shop">
                <Button size="lg">Explore Laptops</Button>
              </Link>
              <Link href="/quality">
                <Button size="lg" variant="outline">
                  Our Quality Standard
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 premium-glow" />
            <div className="relative flex h-full w-full items-center justify-center rounded-3xl border border-border bg-surface">
              <Cpu size={96} className="text-primary/60" />
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BRANDS */}
      <section className="border-b border-border py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-10 px-4 text-lg font-semibold text-muted-foreground md:px-6">
          <span>HP</span>
          <span>Dell</span>
          <span>Lenovo</span>
        </div>
      </section>

      {/* FEATURED */}
      {featured && featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl font-bold">Featured Laptops</h2>
            <Link href="/shop" className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p as any} />
            ))}
          </div>
        </section>
      )}

      {/* SHOP BY PURPOSE */}
      <section className="border-y border-border bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="mb-8 text-2xl font-bold">Shop by Purpose</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { href: "/collections/business", title: "Business", desc: "Built for reliability and productivity." },
              { href: "/collections/student", title: "Student", desc: "Affordable performance for study." },
              { href: "/collections/premium", title: "Premium", desc: "Top-tier specs and finish." },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group rounded-2xl border border-border bg-background p-8 transition-shadow hover:shadow-glow"
              >
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                <span className="mt-4 inline-block text-sm font-medium text-primary group-hover:underline">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY / INSPECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "PRIME LAP Quality Standard", desc: "Every laptop passes a rigorous multi-point inspection." },
            { icon: BadgeCheck, title: "Warranty Included", desc: "Every unit ships with a clear, configurable warranty." },
            { icon: Truck, title: "Reliable Delivery", desc: "Tracked delivery across Sri Lanka with pickup options." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-border p-6">
              <f.icon className="text-primary" size={28} />
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      {newArrivals && newArrivals.length > 0 && (
        <section className="border-t border-border py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="text-2xl font-bold">New Arrivals</h2>
              <Link href="/shop" className="text-sm font-medium text-primary hover:underline">
                View all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {newArrivals.map((p) => (
                <ProductCard key={p.id} product={p as any} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEWSLETTER */}
      <section className="border-t border-border bg-surface py-16">
        <div className="mx-auto max-w-2xl px-4 text-center md:px-6">
          <h2 className="text-2xl font-bold">Stay Updated</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            New arrivals and best-value laptops, occasionally in your inbox.
          </p>
          <form className="mx-auto mt-6 flex max-w-md gap-2">
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="h-11 flex-1 rounded-lg border border-border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
