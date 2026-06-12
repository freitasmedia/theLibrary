import { OpenLibraryResponse } from "../models/OpenLibraryResponse";
import Image from "next/image";
import { AddToFavoritesButton } from "./AddToFavoritesButton";

type BookResultProps = {
  query: string;
};

export const BookResult = async ({ query }: BookResultProps) => {
  const response = await fetch(
    `https://openlibrary.org/search.json?q=${query}`,
  );
  const data: OpenLibraryResponse = await response.json();

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 p-4">
        {data.docs.map((b) => (
          <div
            key={b.key}
            className="border border-mist-500 rounded p-3 flex flex-col items-center shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <Image
              src={
                b.cover_i
                  ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg`
                  : "/fallback.png"
              }
              alt={b.title}
              width={150}
              height={150}
              className="mx-auto rounded shadow-sm"
            />
            <h2 className="mt-2 text-center font-semibold line-clamp-2">
              {b.title}
            </h2>
            <p className="text-center text-sm text-gray-600 line-clamp-2">
              {b.author_name?.join(", ")}
            </p>
            <p className="text-xs text-gray-500">{b.first_publish_year}</p>
            <AddToFavoritesButton book={b} />
          </div>
        ))}
      </div>
    </>
  );
};
