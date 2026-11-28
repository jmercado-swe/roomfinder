import Link from "next/link";
import type { Room } from "@/lib/types";

interface RoomCardProps {
  room: Room;
}

// Formats 8500 as "₱8,500"
function formatPrice(price: number): string {
  return `₱${price.toLocaleString("en-PH")}`;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <article className="flex flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">
        <Link href={`/rooms/${room.id}`} className="hover:text-teal-700 hover:underline">
          {room.title}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-slate-600">{room.location}</p>
      <p className="mt-3 line-clamp-2 text-slate-700">{room.description}</p>
      <p className="mt-4 text-lg font-bold text-slate-900">
        <span className="rounded bg-amber-500 px-2 py-1">{formatPrice(room.price)}</span>
        <span className="ml-1 text-sm font-normal text-slate-600">/ month</span>
      </p>
    </article>
  );
}
