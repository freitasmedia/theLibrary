import Link from "next/link";

export default function Header() {
  return (
    <>
      <header className="w-full bg-orange-700 text-white">
        <nav className="max-w-6xl mx-auto h-10 flex items-end justify-between px-4">
          <Link href="/">The Library</Link>

          <ul className="flex gap-4">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/favorites">Favorites</Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
