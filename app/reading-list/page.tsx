import { BookCard } from "../components/BookCard";
import { Pagination } from "../components/Pagination";
import { RemoveFromListBtn } from "../components/RemoveFromListBtn";
import { connectDB } from "../lib/db";
import {
  readingListBook,
  ReadingListBook,
} from "../schemas/readingListBookSchema";

type ReadingListProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function ReadingList({ searchParams }: ReadingListProps) {
  const { page } = await searchParams;

  const pageNumber = Number(page) || 1;
  const pageSize = 12;

  await connectDB();

  const total = await readingListBook.countDocuments();

  const books = await readingListBook
    .find()
    .skip((pageNumber - 1) * pageSize)
    .limit(pageSize)
    .lean<ReadingListBook[]>();

  return (
    <>
      <div>
        <h1 className="mb-8 text-3xl font-bold text-center">My reading List</h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((b) => (
            <BookCard
              key={b.key}
              book={b}
              actions={<RemoveFromListBtn bookKey={b.key} />}
            />
          ))}
        </div>

        <div className="flex justify-center py-4">
          <Pagination
            numberOfBooks={total}
            page={pageNumber}
            pathname="/reading-list"
          />{" "}
        </div>
      </div>
    </>
  );
}
