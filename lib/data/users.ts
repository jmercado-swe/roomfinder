import { getSql } from "@/lib/db";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  password: string; // bcrypt hash
}

export async function getUserByEmail(email: string): Promise<UserRecord | null> {
  const sql = getSql();
  const rows = await sql`
    SELECT id, name, email, password FROM users WHERE email = ${email.toLowerCase()}
  `;
  return (rows[0] as UserRecord | undefined) ?? null;
}

export async function createUser(
  name: string,
  email: string,
  passwordHash: string,
): Promise<string> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO users (name, email, password)
    VALUES (${name}, ${email.toLowerCase()}, ${passwordHash})
    RETURNING id
  `;
  return String(rows[0].id);
}
