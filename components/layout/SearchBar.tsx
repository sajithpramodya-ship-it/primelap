"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { formatLKR } from "@/lib/utils/format";

interface Suggestion {
  id: string;
  name: string;
  slug: string;
  price: number;
  images: { url: string; is_primary: boolean }[];
}

export function SearchBar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const json = await res.json();
        setResults(json.results ?? []);
      } finally {
        setLoading(false);
      }
    }, 250); // debounce
    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative hidden md:block">
      {!open ? (
        <button
          aria-label="Search"
          onClick={() => setOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
        >
          <Search size={18} />
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search laptops..."
            className="h-9 w-64 rounded-lg border border-border bg-background pl-9 pr-8 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={() => {
              setOpen(false);
              setQuery("");
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X size={14} />
          </button>

          {query.trim().length >= 2 && (
            <div className="absolute right-0 top-11 z-50 w-80 rounded-xl border border-border bg-surface p-2 shadow-lg">
              {loading ? (
                <p className="p-3 text-xs text-muted-foreground">Searching…</p>
              ) : results.length === 0 ? (
                <p className="p-3 text-xs text-muted-foreground">No laptops found.</p>
              ) : (
                results.map((r) => {
                  const img = r.images?.find((i) => i.is_primary) ?? r.images?.[0];
                  return (
                    <Link
                      key={r.id}
                      href={`/product/${r.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted"
                    >
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded bg-muted">
                        {img && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={img.url} alt="" className="h-full w-full object-cover" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{r.name}</p>
                        <p className="text-xs text-muted-foreground">{formatLKR(r.price)}</p>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
