import { connectDB } from "../lib/db";
import { readingListBook } from "../schemas/readingListBookSchema";
import Image from "next/image";

export default async function ReadingList() {
  await connectDB();

  const ReadingList = await readingListBook.find();

  return (
    <>
      <div>
        <h1 className="mb-8 text-3xl font-bold text-center">My reading List</h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ReadingList.map((b) => (
            <div
              key={b._id}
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
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
