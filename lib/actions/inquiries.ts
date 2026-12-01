"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteInquiryBySender, setInquiryAnswered } from "@/lib/data/inquiries";
import { getCurrentUserId } from "@/lib/session";

// Room owner marks an inquiry as answered or not answered (Update)
export async function toggleInquiryAnswered(inquiryId: string, answered: boolean): Promise<void> {
  const userId = await getCurrentUserId();
  if (!userId) {
    redirect("/login");
  }
  try {
    await setInquiryAnswered(inquiryId, userId, answered);
  } catch (error) {
    console.error("toggleInquiryAnswered failed:", error);
    throw new Error("Could not update the inquiry. Please try again.");
  }
  revalidatePath("/profile");
}

// Sender deletes an inquiry they sent (Delete)
export async function deleteInquiry(inquiryId: string): Promise<void> {
  const userId = await getCurrentUserId();
  if (!userId) {
    redirect("/login");
  }
  try {
    await deleteInquiryBySender(inquiryId, userId);
  } catch (error) {
    console.error("deleteInquiry failed:", error);
    throw new Error("Could not delete the inquiry. Please try again.");
  }
  revalidatePath("/profile");
}
