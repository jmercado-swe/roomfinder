// Shared types for RoomFinder (matches docs/architecture.md and sql/schema.sql)

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Room {
  id: string;
  ownerId: string;
  ownerName: string;
  title: string;
  description: string;
  price: number; // monthly rent in Philippine pesos
  location: string; // city/province
  createdAt: string;
}

export interface Inquiry {
  id: string;
  roomId: string;
  roomTitle: string;
  senderId: string;
  senderName: string;
  senderEmail: string;
  message: string;
  answered: boolean;
  createdAt: string;
}

export interface RoomFilters {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
}

// What a form gets back after a failed submit
export interface FormState {
  message?: string | null;
  errors?: Record<string, string[] | undefined>;
  values?: Record<string, string>; // what the user typed, so the form keeps it after an error
}
