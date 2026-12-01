"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { authenticate } from "@/lib/actions/auth";

export default function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/profile";
  // Keep only the path part, so we never redirect to another site
  const redirectTo = callbackUrl.startsWith("/") ? callbackUrl : new URL(callbackUrl).pathname;

  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);
  // Controlled so the email stays filled in after a wrong password
  const [email, setEmail] = useState("");

  return (
    <form action={formAction} className="card space-y-5">
      <div>
        <label htmlFor="email" className="font-semibold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          aria-describedby="login-error"
          className="input-field"
        />
      </div>
      <div>
        <label htmlFor="password" className="font-semibold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-describedby="login-error"
          className="input-field"
        />
      </div>
      <input type="hidden" name="redirectTo" value={redirectTo} />
      <div id="login-error" aria-live="polite" aria-atomic="true">
        {errorMessage && <p className="text-sm text-red-700">{errorMessage}</p>}
      </div>
      <button type="submit" disabled={isPending} className="btn-primary w-full">
        {isPending ? "Logging in..." : "Log in"}
      </button>
      <p className="text-center text-sm text-slate-600">
        New to RoomFinder?{" "}
        <Link href="/signup" className="font-semibold text-teal-800 underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}
