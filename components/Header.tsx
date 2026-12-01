import Link from "next/link";
import { auth } from "@/auth";
import { signOutAction } from "@/lib/actions/auth";

export default async function Header() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="bg-teal-700 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-2xl font-bold">
          RoomFinder
        </Link>
        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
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
            {user ? (
              <>
                <li>
                  <Link href="/profile" className="hover:underline">
                    Profile
                  </Link>
                </li>
                <li>
                  <form action={signOutAction}>
                    <button
                      type="submit"
                      className="rounded-lg border border-white px-3 py-1 font-semibold hover:bg-white hover:text-teal-800"
                    >
                      Log out
                    </button>
                  </form>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/login" className="hover:underline">
                    Log in
                  </Link>
                </li>
                <li>
                  <Link
                    href="/signup"
                    className="rounded-lg bg-white px-3 py-1 font-semibold text-teal-800 hover:bg-teal-50"
                  >
                    Sign up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
