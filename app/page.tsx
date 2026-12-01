import type { Metadata } from "next";
import EmptyState from "@/components/EmptyState";
import FilterBar from "@/components/FilterBar";
import RoomCard from "@/components/RoomCard";
import { getRooms } from "@/lib/data/rooms";
import type { RoomFilters } from "@/lib/types";

export const metadata: Metadata = {
  title: { absolute: "Browse Rooms | RoomFinder" },
  description: "Browse affordable rooms for rent and compare prices by location.",
};

// Turn "?minPrice=3000" into a number, or undefined if empty or not a number
function toNumber(value: string | string[] | undefined): number | undefined {
  if (typeof value !== "string" || value.trim() === "") return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

export default async function Home({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  const filters: RoomFilters = {
    location: typeof params.location === "string" ? params.location.trim() || undefined : undefined,
    minPrice: toNumber(params.minPrice),
    maxPrice: toNumber(params.maxPrice),
  };
  const rooms = await getRooms(filters);
  const isFiltered = Object.values(filters).some((value) => value !== undefined);

  return (
    <main id="main" className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-bold">Find a room that fits your budget</h1>
      <p className="mt-2 text-slate-600">Browse rooms for rent from owners near you.</p>

      <div className="mt-6">
        <FilterBar filters={filters} />
      </div>

      <p className="mt-6 text-sm text-slate-600" aria-live="polite">
        {rooms.length} {rooms.length === 1 ? "room" : "rooms"} found
      </p>

      {rooms.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            title="No rooms found"
            message={
              isFiltered
                ? "Try a different location or a wider price range."
                : "No one has posted a room yet. Be the first!"
            }
            actionHref={isFiltered ? "/" : "/rooms/new"}
            actionLabel={isFiltered ? "Clear filters" : "Post a Room"}
          />
        </div>
      ) : (
        <section aria-labelledby="listings-heading" className="mt-4">
          <h2 id="listings-heading" className="sr-only">
            Room listings
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
