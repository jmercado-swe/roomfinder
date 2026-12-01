import { neon } from "@neondatabase/serverless";

// Creates the database client when a query runs, so the app can still build without DATABASE_URL
export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set. Run `vercel env pull .env.local`.");
  }
  return neon(url);
}
