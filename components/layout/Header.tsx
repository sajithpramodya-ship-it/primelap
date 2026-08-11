import Link from "next/link";
import { Heart, ShoppingCart, User } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { SearchBar } from "./SearchBar";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/collections/business", label: "Business" },
  { href: "/collections/student", label: "Student" },
  { href: "/collections/premium", label: "Premium" },
  { href: "/compare", label: "Compare" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <SearchBar />
          <ThemeToggle />
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
          >
            <Heart size={18} />
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
          >
            <ShoppingCart size={18} />
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
          >
            <User size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}
