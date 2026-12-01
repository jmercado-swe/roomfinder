import type { NextAuthConfig } from "next-auth";

// Pages that need a signed-in user
const PROTECTED_PATHS = [/^\/rooms\/new$/, /^\/rooms\/[^/]+\/edit$/, /^\/profile$/];

// Light settings shared with proxy.ts. No database or bcrypt code here.
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);
      const path = nextUrl.pathname;

      if (PROTECTED_PATHS.some((pattern) => pattern.test(path))) {
        return isLoggedIn; // false sends the user to /login
      }

      // Signed-in users don't need the login or sign-up pages
      if (isLoggedIn && (path === "/login" || path === "/signup")) {
        return Response.redirect(new URL("/profile", nextUrl));
      }

      return true;
    },
    // Keep the user's id in the token so pages and actions know who is signed in
    jwt({ token, user }) {
      if (user?.id) {
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user && typeof token.id === "string") {
        session.user.id = token.id;
      }
      return session;
    },
  },
  providers: [], // added in auth.ts
} satisfies NextAuthConfig;
