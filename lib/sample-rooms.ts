import type { Room } from "./types";

// Temporary sample data until the database is connected (issue: Set up database and data models)
export const sampleRooms: Room[] = [
  {
    id: "1",
    ownerId: "u1",
    title: "Solo room near Ortigas",
    description:
      "Furnished room with aircon, Wi-Fi, and a shared kitchen. Walking distance to offices.",
    price: 8500,
    location: "Pasig City, Metro Manila",
    createdAt: "2026-11-20",
  },
  {
    id: "2",
    ownerId: "u2",
    title: "Bedspace for students",
    description: "Shared room for 2 near universities. Water and electricity included.",
    price: 3500,
    location: "Manila, Metro Manila",
    createdAt: "2026-11-22",
  },
  {
    id: "3",
    ownerId: "u1",
    title: "Studio with Taal view",
    description: "Small studio with its own bathroom and a cool climate all year.",
    price: 12000,
    location: "Tagaytay, Cavite",
    createdAt: "2026-11-25",
  },
];
