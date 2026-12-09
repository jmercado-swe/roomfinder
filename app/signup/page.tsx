import type { Metadata } from "next";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a free RoomFinder account to post rooms and contact owners.",
  keywords: [
    "RoomFinder signup",
    "create account",
    "room rentals",
    "student housing",
    "affordable rooms",
  ],
};

export default function SignupPage() {
  return (
    <main id="main" className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-3xl font-bold">Create an account</h1>
      <p className="mt-2 text-slate-600">It's free. Post rooms or contact owners.</p>
      <div className="mt-6">
        <SignupForm />
      </div>
    </main>
  );
}
