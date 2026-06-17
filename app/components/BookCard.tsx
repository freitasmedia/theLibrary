import Image from "next/image";
import { OpenLibraryBook } from "../models/OpenLibraryBook";
import { ReactNode } from "react";
import { ReadingListBook } from "../schemas/readingListBookSchema";

type BookCardProps = {
  book: OpenLibraryBook | ReadingListBook;
  actions?: ReactNode;
};

export function BookCard({ book, actions }: BookCardProps) {
  const coverSrc = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "/fallback.png";

  return (
    <div className="border border-mist-500 rounded p-3 flex flex-col items-center shadow-lg hover:shadow-xl transition-shadow duration-300">
      <Image
        src={coverSrc}
        alt={book.title}
        width={150}
        height={220}
        className="mx-auto rounded shadow-sm"
      />
      <h2 className="mt-2 text-center font-semibold line-clamp-2">
        {book.title}
      </h2>
      <p className="text-center text-sm text-gray-600 line-clamp-2">
        {book.author_name?.join(", ")}
      </p>
      <p className="text-xs text-gray-500">{book.first_publish_year}</p>
      {actions}
    </div>
  );
}
