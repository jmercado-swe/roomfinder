"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { deleteRoomForOwner, insertRoom, updateRoomForOwner } from "@/lib/data/rooms";
import { getCurrentUserId } from "@/lib/session";
import type { FormState } from "@/lib/types";

const RoomSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters.").max(120),
  description: z.string().trim().min(20, "Description must be at least 20 characters."),
  price: z.coerce
    .number({ message: "Please enter a monthly price." })
    .int("Price must be a whole number.")
    .min(500, "Price must be at least ₱500.")
    .max(1000000, "Price looks too high."),
  location: z.string().trim().min(3, "Please enter the city and province."),
});

// Server Actions can be called directly, so each one checks the signed-in user
async function requireUserId(): Promise<string> {
  const userId = await getCurrentUserId();
  if (!userId) {
    redirect("/login");
  }
  return userId;
}

// Text the user typed, sent back on errors so the form doesn't clear
function roomValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  for (const key of ["title", "description", "price", "location"]) {
    values[key] = String(formData.get(key) ?? "");
  }
  return values;
}

function parseRoom(formData: FormData) {
  return RoomSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    price: formData.get("price"),
    location: formData.get("location"),
  });
}

export async function createRoom(_prevState: FormState, formData: FormData): Promise<FormState> {
  const userId = await requireUserId();
  const result = parseRoom(formData);
  if (!result.success) {
    return {
      message: "Please fix the errors below.",
      errors: z.flattenError(result.error).fieldErrors,
      values: roomValues(formData),
    };
  }

  let roomId: string;
  try {
    roomId = await insertRoom(userId, result.data);
  } catch (error) {
    console.error("createRoom failed:", error);
    return { message: "Could not post your room. Please try again.", values: roomValues(formData) };
  }

  revalidatePath("/");
  revalidatePath("/profile");
  redirect(`/rooms/${roomId}`);
}

export async function updateRoom(
  roomId: string,
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const userId = await requireUserId();
  const result = parseRoom(formData);
  if (!result.success) {
    return {
      message: "Please fix the errors below.",
      errors: z.flattenError(result.error).fieldErrors,
      values: roomValues(formData),
    };
  }

  try {
    const updated = await updateRoomForOwner(roomId, userId, result.data);
    if (!updated) {
      return { message: "You can only edit your own listings.", values: roomValues(formData) };
    }
  } catch (error) {
    console.error("updateRoom failed:", error);
    return {
      message: "Could not save your changes. Please try again.",
      values: roomValues(formData),
    };
  }

  revalidatePath("/");
  revalidatePath("/profile");
  revalidatePath(`/rooms/${roomId}`);
  redirect(`/rooms/${roomId}`);
}

export async function deleteRoom(roomId: string): Promise<void> {
  const userId = await requireUserId();
  try {
    await deleteRoomForOwner(roomId, userId);
  } catch (error) {
    console.error("deleteRoom failed:", error);
    throw new Error("Could not delete the room. Please try again.");
  }

  revalidatePath("/");
  revalidatePath("/profile");
  redirect("/profile");
}
