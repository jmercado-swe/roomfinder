import { NextResponse } from "next/server";
import { z } from "zod";
import { getRoomById } from "@/lib/data/rooms";
import { insertInquiry } from "@/lib/data/inquiries";
import { getCurrentUserId } from "@/lib/session";
import type { Inquiry } from "@/lib/types";

const InquirySchema = z.object({
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(1000, "Message must be 1000 characters or less."),
});

type ErrorBody = { error: string };

// POST /api/rooms/[id]/inquiries  body: { "message": "..." }
// Called from the InquiryForm client component.
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse<Inquiry | ErrorBody>> {
  const userId = await getCurrentUserId();
  if (!userId) {
    return NextResponse.json({ error: "Please log in to send an inquiry." }, { status: 401 });
  }

  const { id } = await params;
  const room = await getRoomById(id);
  if (!room) {
    return NextResponse.json({ error: "Room not found." }, { status: 404 });
  }
  if (room.ownerId === userId) {
    return NextResponse.json(
      { error: "You can't send an inquiry about your own room." },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const result = InquirySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.issues[0].message }, { status: 400 });
  }

  try {
    const inquiry = await insertInquiry(room.id, userId, result.data.message);
    return NextResponse.json(inquiry, { status: 201 });
  } catch (error) {
    console.error("POST inquiry failed:", error);
    return NextResponse.json(
      { error: "Could not send your inquiry. Please try again." },
      { status: 500 },
    );
  }
}
