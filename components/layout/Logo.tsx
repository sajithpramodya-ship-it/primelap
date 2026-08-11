import Link from "next/link";

/**
 * The supplied PRIME LAP logo file (public/images/primelap-logo.jpeg) has a
 * solid dark background, so it only reads correctly on dark surfaces (hero,
 * footer). For the header wordmark — which must work in both light and dark
 * mode — we use a lightweight text + icon mark built from the same crown
 * silhouette and gradient. Swap in a transparent PNG/SVG export of the
 * original logo here as soon as one is available; nothing else changes.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <svg width="28" height="24" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="primelap-grad" x1="0" y1="0" x2="100" y2="80">
            <stop offset="0%" stopColor="hsl(189 94% 46%)" />
            <stop offset="100%" stopColor="hsl(258 85% 68%)" />
          </linearGradient>
        </defs>
        <path
          d="M50 4 L62 32 L82 18 L74 56 L26 56 L18 18 L38 32 Z"
          stroke="url(#primelap-grad)"
          strokeWidth="4"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span className="text-lg font-bold tracking-tight">
        PRIME<span className="gradient-text">LAP</span>
      </span>
    </Link>
  );
}
