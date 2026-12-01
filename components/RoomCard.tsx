import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Room } from "@/lib/types";

interface RoomCardProps {
  room: Room;
  showOwner?: boolean; // hide on the profile page, where all rooms are yours
}

export default function RoomCard({ room, showOwner = true }: RoomCardProps) {
  return (
    <article className="card flex flex-col">
      <h3 className="text-xl font-semibold text-slate-900">
        <Link href={`/rooms/${room.id}`} className="hover:text-teal-700 hover:underline">
          {room.title}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-slate-600">{room.location}</p>
      <p className="mt-3 line-clamp-2 text-slate-700">{room.description}</p>
      <p className="mt-4 text-lg font-bold text-slate-900">
        <span className="rounded bg-amber-400 px-2 py-1">{formatPrice(room.price)}</span>
        <span className="ml-1 text-sm font-normal text-slate-600">/ month</span>
      </p>
      {showOwner && <p className="mt-3 text-sm text-slate-600">Posted by {room.ownerName}</p>}
    </article>
  );
}
