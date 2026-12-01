// Shared types for RoomFinder (matches docs/architecture.md)

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Room {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  price: number; // monthly rent in Philippine pesos
  location: string; // city/province
  imageUrl?: string;
  createdAt: string;
}

export interface Inquiry {
  id: string;
  roomId: string;
  senderId: string;
  message: string;
  createdAt: string;
}
