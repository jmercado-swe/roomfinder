import Link from "next/link";

interface HeaderProps {
  isLoggedIn?: boolean;
}

const linkClass =
  "rounded px-1 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Header({ isLoggedIn = false }: HeaderProps) {
  return (
    <header className="bg-teal-700 text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link
          href="/"
          className="text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          RoomFinder
        </Link>

        <nav aria-label="Main">
          <ul className="flex flex-wrap items-center gap-4">
            <li>
              <Link href="/" className={linkClass}>
                Browse rooms
              </Link>
            </li>
            {isLoggedIn ? (
              <>
                <li>
                  <Link href="/rooms/new" className={linkClass}>
                    Post a room
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className={linkClass}>
                    My profile
                  </Link>
                </li>
                <li>
                  <form action="/api/auth/logout" method="post">
                    <button type="submit" className={linkClass}>
                      Log out
                    </button>
                  </form>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/login" className={linkClass}>
                    Log in
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className={linkClass}>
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
