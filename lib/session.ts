import { auth } from "@/auth";

// Returns the signed-in user's id, or null when signed out
export async function getCurrentUserId(): Promise<string | null> {
  const session = await auth();
  return session?.user?.id ?? null;
}
