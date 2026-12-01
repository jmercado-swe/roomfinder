import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-5xl px-4 py-16 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-slate-600">
        We couldn&apos;t find that page or room. It may have been removed.
      </p>
      <Link href="/" className="btn-primary mt-6 inline-block">
        Back to rooms
      </Link>
    </main>
  );
}
