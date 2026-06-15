import Link from "next/link";
import { BookOpen, House, Bookmark } from "lucide-react";

export default function Header() {
  return (
    <>
      <header className="w-full bg-[#a77f4a] text-[#342a20]">
        <nav className="max-w-6xl mx-auto h-10 flex items-end justify-between px-4">
          <Link href="/" className="flex items-center gap-1">
            The Library
            <BookOpen size={18} />
          </Link>

          <ul className="flex gap-6">
            <li>
              <Link href="/" className="flex items-center gap-1">
                <House size={18} />
                Home
              </Link>
            </li>
            <li>
              <Link href="/reading-list" className="flex items-center gap-1">
                <Bookmark size={18} />
                Reading list
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
