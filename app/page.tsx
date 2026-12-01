import type { Metadata } from "next";
import RoomCard from "@/components/RoomCard";
import { sampleRooms } from "@/lib/sample-rooms";

export const metadata: Metadata = {
  title: { absolute: "Browse Rooms | RoomFinder" },
  description: "Browse affordable rooms for rent and compare prices by location.",
};

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-bold">Find a room that fits your budget</h1>
      <p className="mt-2 text-slate-600">Browse rooms for rent from owners near you.</p>
      <section aria-label="Room listings" className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sampleRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </section>
    </main>
  );
}
