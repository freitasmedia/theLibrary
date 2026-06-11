import { OpenLibraryResponse } from "../models/OpenLibraryResponse";
import Image from "next/image";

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
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {data.docs.map((b) => (
          <div key={b.key} className="border rounded p-3">
            <h2 className="font-semibold">{b.title}</h2>
            <p className="text-sm text-gray-600">{b.author_name?.join(", ")}</p>
            <p className="text-xs text-gray-500">{b.first_publish_year}</p>

            <Image
              src={`https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg`}
              alt={b.title}
              width={100}
              height={150}
              className="mt-2"
            />
          </div>
        ))}
      </div>
    </>
  );
};
