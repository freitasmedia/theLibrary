import { BookCard } from "../components/BookCard";
import { connectDB } from "../lib/db";
import { readingListBook } from "../schemas/readingListBookSchema";

export default async function ReadingList() {
  await connectDB();
  const ReadingList = await readingListBook.find();

  return (
    <>
      <div>
        <h1 className="mb-8 text-3xl font-bold text-center">My reading List</h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ReadingList.map((b) => (
            <BookCard key={b._id.toString()} book={b} />
          ))}
        </div>
      </div>
    </>
  );
}
