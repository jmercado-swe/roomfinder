"use client";

import Link from "next/link";
import { useActionState } from "react";
import FieldError from "./FieldError";
import { signup } from "@/lib/actions/auth";
import type { FormState } from "@/lib/types";

const initialState: FormState = { message: null, errors: {} };

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  {
    name: "password",
    label: "Password (at least 8 characters)",
    type: "password",
    autoComplete: "new-password",
  },
  {
    name: "confirmPassword",
    label: "Confirm password",
    type: "password",
    autoComplete: "new-password",
  },
] as const;

export default function SignupForm() {
  const [state, formAction, isPending] = useActionState(signup, initialState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} noValidate className="card space-y-5">
      {state.message && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">
          {state.message}
        </p>
      )}
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className="font-semibold">
            {field.label}
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            defaultValue={state.values?.[field.name]}
            aria-describedby={`${field.name}-error`}
            aria-invalid={errors[field.name] ? true : undefined}
            className="input-field"
          />
          <FieldError id={`${field.name}-error`} errors={errors[field.name]} />
        </div>
      ))}
      <button type="submit" disabled={isPending} className="btn-primary w-full">
        {isPending ? "Creating account..." : "Sign up"}
      </button>
      <p className="text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-teal-800 underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
