import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteRoomButton from "@/components/DeleteRoomButton";
import InquiryForm from "@/components/InquiryForm";
import { getRoomById } from "@/lib/data/rooms";
import { formatDate, formatPrice } from "@/lib/format";
import { getCurrentUserId } from "@/lib/session";

export async function generateMetadata({ params }: PageProps<"/rooms/[id]">): Promise<Metadata> {
  const { id } = await params;
  const room = await getRoomById(id);
  if (!room) return { title: "Room Not Found" };
  return {
    title: room.title,
    description: `${formatPrice(room.price)}/month in ${room.location}. ${room.description.slice(0, 120)}`,
  };
}

export default async function RoomDetailsPage({ params }: PageProps<"/rooms/[id]">) {
  const { id } = await params;
  const [room, userId] = await Promise.all([getRoomById(id), getCurrentUserId()]);
  if (!room) notFound();

  const isOwner = userId === room.ownerId;

  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/" className="text-sm font-semibold text-teal-800 hover:underline">
        ← Back to all rooms
      </Link>

      <article className="card mt-4">
        <h1 className="text-3xl font-bold">{room.title}</h1>
        <p className="mt-2 text-slate-600">{room.location}</p>
        <p className="mt-4 inline-block rounded-full bg-amber-400 px-4 py-1 text-lg font-bold text-slate-900">
          {formatPrice(room.price)} / month
        </p>
        <p className="mt-4 whitespace-pre-line text-slate-800">{room.description}</p>
        <p className="mt-4 text-sm text-slate-600">
          Posted by {room.ownerName} on {formatDate(room.createdAt)}
        </p>

        {isOwner && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-4">
            <Link href={`/rooms/${room.id}/edit`} className="btn-secondary">
              Edit
            </Link>
            <DeleteRoomButton roomId={room.id} title={room.title} />
          </div>
        )}
      </article>

      {!isOwner && (
        <section aria-labelledby="inquiry-heading" className="card mt-6">
          <h2 id="inquiry-heading" className="text-xl font-bold">
            Interested? Ask the owner
          </h2>
          <div className="mt-4">
            {userId ? (
              <InquiryForm roomId={room.id} />
            ) : (
              <p className="text-slate-700">
                <Link
                  href={`/login?callbackUrl=/rooms/${room.id}`}
                  className="font-semibold text-teal-800 underline"
                >
                  Log in
                </Link>{" "}
                to send the owner a message.
              </p>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
