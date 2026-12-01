import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

// Redirects signed-out users away from protected pages before they load
export default NextAuth(authConfig).auth;

export const config = {
  matcher: ["/rooms/new", "/rooms/:id/edit", "/profile", "/login", "/signup"],
};
