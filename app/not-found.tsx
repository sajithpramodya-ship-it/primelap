import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center md:px-6">
      <span className="gradient-text text-6xl font-bold">404</span>
      <h1 className="mt-4 text-xl font-semibold">Looks like this page took a wrong turn.</h1>
      <Link href="/" className="mt-8">
        <Button>Back to PRIME LAP</Button>
      </Link>
    </div>
  );
}
