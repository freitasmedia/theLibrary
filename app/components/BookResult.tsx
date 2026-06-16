import { Pagination } from "./Pagination";
import { fetchBooks } from "../lib/fetchBooks";
import { BookCard } from "./BookCard";
import { AddToListBtn } from "./AddToListBtn";

type BookResultProps = {
  q: string;
  page: number;
};

export const BookResult = async ({ q, page }: BookResultProps) => {
  try {
    const data = await fetchBooks(q, page);
    if (!data.docs.length) {
      return (
        <div className="p-6 text-center text-gray-700">
          Inga böcker hittades för "{q}".
        </div>
      );
    }

    return (
      <>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 p-4">
          {data.docs.map((b) => (
            <BookCard
              key={b.key}
              book={b}
              actions={<AddToListBtn book={b} />}
            />
          ))}
        </div>

        <div className="flex justify-center py-4">
          <Pagination
            numberOfBooks={data.numFound}
            q={q}
            page={page}
            pathname="/books"
          />
        </div>
      </>
    );
  } catch (error) {
    return (
      <div className="p-6 text-center text-red-500">
        Det gick inte att hämta böcker just nu. Försök igen om en liten stund.
      </div>
    );
  }
};
