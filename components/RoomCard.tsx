import Link from "next/link";

interface RoomCardProps {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  ownerName?: string;
}

export default function RoomCard({
  id,
  title,
  description,
  price,
  location,
  ownerName,
}: RoomCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-xl font-semibold text-slate-900">
          <Link
            href={`/rooms/${id}`}
            className="text-teal-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            {title}
          </Link>
        </h2>
        <p className="shrink-0 rounded bg-amber-500 px-2 py-1 text-sm font-semibold text-slate-900">
          {"\u20B1"}
          {price.toLocaleString("en-PH")} per month
        </p>
      </div>
      <p className="line-clamp-3 text-slate-600">{description}</p>
      <div className="text-sm text-slate-600">
        <p>Location: {location}</p>
        {ownerName ? <p>Listed by {ownerName}</p> : null}
      </div>
    </article>
  );
}
