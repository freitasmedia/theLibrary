import { BookResultSkeleton } from "../components/BookResultSkeleton";
import { SearchBook } from "../components/SearchBook";

export default function Loading() {
  return (
    <>
      <h1 className="text-4xl font-bold">Search result</h1>
      <h3 className="mt-2 text-md text-gray-600">
        Search for more books and add them to your reading list
      </h3>
      <SearchBook />
      <div className="mt-6">
        <BookResultSkeleton />
      </div>
    </>
  );
}
