import type { Metadata } from "next";
import { auth } from "@/auth";
import EmptyState from "@/components/EmptyState";
import InquiryItem from "@/components/InquiryItem";
import RoomCard from "@/components/RoomCard";
import { getInquiriesForOwner, getInquiriesSentBy } from "@/lib/data/inquiries";
import { getRoomsByOwner } from "@/lib/data/rooms";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "My Profile",
  robots: { index: false },
};

export default async function ProfilePage() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) redirect("/login?callbackUrl=/profile");

  const [rooms, received, sent] = await Promise.all([
    getRoomsByOwner(userId),
    getInquiriesForOwner(userId),
    getInquiriesSentBy(userId),
  ]);

  return (
    <main id="main" className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-bold">Hi, {session?.user?.name ?? "there"}!</h1>
      <p className="mt-2 text-slate-600">Manage your listings and inquiries.</p>

      <section aria-labelledby="my-rooms" className="mt-8">
        <h2 id="my-rooms" className="text-2xl font-bold">
          My Listings ({rooms.length})
        </h2>
        {rooms.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No listings yet"
              message="Have a room to rent out? Post it so renters can find it."
              actionHref="/rooms/new"
              actionLabel="Post a Room"
            />
          </div>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} showOwner={false} />
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="received" className="mt-10">
        <h2 id="received" className="text-2xl font-bold">
          Inquiries for My Rooms ({received.length})
        </h2>
        {received.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No inquiries yet"
              message="Messages from renters will show up here."
            />
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {received.map((inquiry) => (
              <InquiryItem key={inquiry.id} inquiry={inquiry} view="received" />
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="sent" className="mt-10">
        <h2 id="sent" className="text-2xl font-bold">
          Inquiries I Sent ({sent.length})
        </h2>
        {sent.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No sent inquiries"
              message="Found a room you like? Open it and send the owner a message."
              actionHref="/"
              actionLabel="Browse Rooms"
            />
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {sent.map((inquiry) => (
              <InquiryItem key={inquiry.id} inquiry={inquiry} view="sent" />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
