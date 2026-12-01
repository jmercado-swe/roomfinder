import type { Metadata } from "next";
import RoomForm from "@/components/RoomForm";
import { createRoom } from "@/lib/actions/rooms";

export const metadata: Metadata = {
  title: "Post a Room",
  description: "List your room for rent on RoomFinder.",
};

// Protected by proxy.ts: guests are sent to /login first
export default function NewRoomPage() {
  return (
    <main id="main" className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-3xl font-bold">Post a Room</h1>
      <p className="mt-2 text-slate-600">Tell renters about your room. All fields are required.</p>
      <div className="mt-6">
        <RoomForm action={createRoom} submitLabel="Post Room" />
      </div>
    </main>
  );
}
