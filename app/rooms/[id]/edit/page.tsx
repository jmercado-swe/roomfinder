import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoomForm from "@/components/RoomForm";
import { updateRoom } from "@/lib/actions/rooms";
import { getRoomById } from "@/lib/data/rooms";
import { getCurrentUserId } from "@/lib/session";

export const metadata: Metadata = {
  title: "Edit Room",
  robots: { index: false },
};

export default async function EditRoomPage({ params }: PageProps<"/rooms/[id]/edit">) {
  const { id } = await params;
  const [room, userId] = await Promise.all([getRoomById(id), getCurrentUserId()]);

  // Only the owner can edit. Others see 404 so we don't reveal anything.
  if (!room || room.ownerId !== userId) notFound();

  return (
    <main id="main" className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-3xl font-bold">Edit Room</h1>
      <p className="mt-2 text-slate-600">Update the details of your listing.</p>
      <div className="mt-6">
        <RoomForm action={updateRoom.bind(null, room.id)} room={room} submitLabel="Save Changes" />
      </div>
    </main>
  );
}
