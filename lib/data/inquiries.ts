import { getSql } from "@/lib/db";
import type { Inquiry } from "@/lib/types";

function toInquiry(row: Record<string, unknown>): Inquiry {
  return {
    id: String(row.id),
    roomId: String(row.room_id),
    roomTitle: String(row.room_title),
    senderId: String(row.sender_id),
    senderName: String(row.sender_name),
    senderEmail: String(row.sender_email),
    message: String(row.message),
    answered: Boolean(row.answered),
    createdAt: new Date(row.created_at as string).toISOString(),
  };
}

export async function insertInquiry(
  roomId: string,
  senderId: string,
  message: string,
): Promise<Inquiry> {
  const sql = getSql();
  const rows = await sql`
    WITH new_inquiry AS (
      INSERT INTO inquiries (room_id, sender_id, message)
      VALUES (${roomId}, ${senderId}, ${message})
      RETURNING *
    )
    SELECT i.*, r.title AS room_title, u.name AS sender_name, u.email AS sender_email
    FROM new_inquiry i
    JOIN rooms r ON r.id = i.room_id
    JOIN users u ON u.id = i.sender_id
  `;
  return toInquiry(rows[0]);
}

// Inquiries the user sent to other owners
export async function getInquiriesSentBy(userId: string): Promise<Inquiry[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT i.*, r.title AS room_title, u.name AS sender_name, u.email AS sender_email
    FROM inquiries i
    JOIN rooms r ON r.id = i.room_id
    JOIN users u ON u.id = i.sender_id
    WHERE i.sender_id = ${userId}
    ORDER BY i.created_at DESC
  `;
  return rows.map(toInquiry);
}

// Inquiries other users sent about this user's rooms
export async function getInquiriesForOwner(ownerId: string): Promise<Inquiry[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT i.*, r.title AS room_title, u.name AS sender_name, u.email AS sender_email
    FROM inquiries i
    JOIN rooms r ON r.id = i.room_id
    JOIN users u ON u.id = i.sender_id
    WHERE r.owner_id = ${ownerId}
    ORDER BY i.created_at DESC
  `;
  return rows.map(toInquiry);
}

// The room owner can mark an inquiry as answered (or not)
export async function setInquiryAnswered(
  id: string,
  ownerId: string,
  answered: boolean,
): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    UPDATE inquiries i SET answered = ${answered}
    FROM rooms r
    WHERE i.id = ${id} AND r.id = i.room_id AND r.owner_id = ${ownerId}
    RETURNING i.id
  `;
  return rows.length > 0;
}

// The sender can delete an inquiry they sent
export async function deleteInquiryBySender(id: string, senderId: string): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    DELETE FROM inquiries WHERE id = ${id} AND sender_id = ${senderId} RETURNING id
  `;
  return rows.length > 0;
}
