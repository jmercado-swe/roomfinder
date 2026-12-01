import { getSql } from "@/lib/db";
import type { Room, RoomFilters } from "@/lib/types";

export interface RoomInput {
  title: string;
  description: string;
  price: number;
  location: string;
}

// Turns a database row into a Room
function toRoom(row: Record<string, unknown>): Room {
  return {
    id: String(row.id),
    ownerId: String(row.owner_id),
    ownerName: String(row.owner_name),
    title: String(row.title),
    description: String(row.description),
    price: Number(row.price),
    location: String(row.location),
    createdAt: new Date(row.created_at as string).toISOString(),
  };
}

// All rooms, newest first, filtered by location and price range
export async function getRooms(filters: RoomFilters = {}): Promise<Room[]> {
  const sql = getSql();
  const location = filters.location ? `%${filters.location}%` : null;
  const minPrice = filters.minPrice ?? null;
  const maxPrice = filters.maxPrice ?? null;

  const rows = await sql`
    SELECT r.*, u.name AS owner_name
    FROM rooms r
    JOIN users u ON u.id = r.owner_id
    WHERE (${location}::text IS NULL OR r.location ILIKE ${location})
      AND (${minPrice}::int IS NULL OR r.price >= ${minPrice})
      AND (${maxPrice}::int IS NULL OR r.price <= ${maxPrice})
    ORDER BY r.created_at DESC
  `;
  return rows.map(toRoom);
}

export async function getRoomById(id: string): Promise<Room | null> {
  // Ignore ids that aren't valid UUIDs instead of letting the query fail
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return null;
  }
  const sql = getSql();
  const rows = await sql`
    SELECT r.*, u.name AS owner_name
    FROM rooms r
    JOIN users u ON u.id = r.owner_id
    WHERE r.id = ${id}
  `;
  return rows[0] ? toRoom(rows[0]) : null;
}

export async function getRoomsByOwner(ownerId: string): Promise<Room[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT r.*, u.name AS owner_name
    FROM rooms r
    JOIN users u ON u.id = r.owner_id
    WHERE r.owner_id = ${ownerId}
    ORDER BY r.created_at DESC
  `;
  return rows.map(toRoom);
}

export async function insertRoom(ownerId: string, data: RoomInput): Promise<string> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO rooms (owner_id, title, description, price, location)
    VALUES (${ownerId}, ${data.title}, ${data.description}, ${data.price}, ${data.location})
    RETURNING id
  `;
  return String(rows[0].id);
}

// Only updates when the room belongs to ownerId. Returns false otherwise.
export async function updateRoomForOwner(
  id: string,
  ownerId: string,
  data: RoomInput,
): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    UPDATE rooms
    SET title = ${data.title}, description = ${data.description},
        price = ${data.price}, location = ${data.location}
    WHERE id = ${id} AND owner_id = ${ownerId}
    RETURNING id
  `;
  return rows.length > 0;
}

// Only deletes when the room belongs to ownerId. Returns false otherwise.
export async function deleteRoomForOwner(id: string, ownerId: string): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    DELETE FROM rooms WHERE id = ${id} AND owner_id = ${ownerId} RETURNING id
  `;
  return rows.length > 0;
}
