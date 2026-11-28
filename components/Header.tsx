import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-teal-700 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-2xl font-bold">
          RoomFinder
        </Link>
        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/" className="hover:underline">
                Browse Rooms
              </Link>
            </li>
            <li>
              <Link href="/rooms/new" className="hover:underline">
                Post a Room
              </Link>
            </li>
            <li>
              <Link href="/profile" className="hover:underline">
                Profile
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:underline">
                Log in
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
