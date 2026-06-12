import { connectDB } from "../lib/db";
import { FavoriteBook } from "../schemas/favoriteBookSchema";
import Image from "next/image";

export default async function Favorites() {
  await connectDB();

  const favorites = await FavoriteBook.find();

  return (
    <>
      <div>
        <h1>My reading List</h1>
        <div>
          {favorites.map((b) => (
            <div key={b._id}>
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
