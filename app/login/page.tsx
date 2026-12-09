import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to post rooms and send inquiries.",
  keywords: [
    "RoomFinder login",
    "room rental account",
    "tenant login",
    "owner login",
    "room listings",
  ],
};

export default function LoginPage() {
  return (
    <main id="main" className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-3xl font-bold">Log in</h1>
      <p className="mt-2 text-slate-600">Welcome back to RoomFinder.</p>
      <div className="mt-6">
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
