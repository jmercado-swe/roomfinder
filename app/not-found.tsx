import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

// Shown for any page that doesn't exist yet (like /rooms/new until it's built)
export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-slate-600">
        This page doesn&apos;t exist yet. It may still be in progress.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800"
      >
        Back to rooms
      </Link>
    </main>
  );
}
