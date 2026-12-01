"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { z } from "zod";
import { signIn, signOut } from "@/auth";
import { createUser, getUserByEmail } from "@/lib/data/users";
import type { FormState } from "@/lib/types";

// Only allow redirects to pages on this site
function safeRedirect(value: FormDataEntryValue | null): string {
  const path = typeof value === "string" ? value : "";
  return path.startsWith("/") && !path.startsWith("//") ? path : "/profile";
}

export async function authenticate(
  _prevState: string | undefined,
  formData: FormData,
): Promise<string | undefined> {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: safeRedirect(formData.get("redirectTo")),
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return error.type === "CredentialsSignin"
        ? "Invalid email or password."
        : "Something went wrong. Please try again.";
    }
    throw error; // includes the redirect after a successful login
  }
}

const SignupSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name."),
    email: z.email("Please enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export async function signup(_prevState: FormState, formData: FormData): Promise<FormState> {
  const result = SignupSchema.safeParse(Object.fromEntries(formData));
  // Keep name and email after an error (never send passwords back)
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
  };
  if (!result.success) {
    return {
      message: "Please fix the errors below.",
      errors: z.flattenError(result.error).fieldErrors,
      values,
    };
  }

  const { name, email, password } = result.data;
  try {
    if (await getUserByEmail(email)) {
      return {
        message: "An account with that email already exists.",
        errors: { email: ["Try logging in instead."] },
        values,
      };
    }
    const passwordHash = await bcrypt.hash(password, 10);
    await createUser(name, email, passwordHash);
  } catch (error) {
    console.error("signup failed:", error);
    return { message: "Could not create your account. Please try again.", values };
  }

  // Log the new user in and send them to their profile
  await signIn("credentials", { email, password, redirectTo: "/profile" });
  return {};
}

export async function signOutAction(): Promise<void> {
  await signOut({ redirectTo: "/" });
}
