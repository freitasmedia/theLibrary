import { Suspense } from "react";
import { BookResult } from "@/app/components/BookResult";
import { House } from "lucide-react";
import Link from "next/link";
import { BookResultSkeleton } from "../components/BookResultSkeleton";
import { SearchBook } from "../components/SearchBook";

type BooksPageProps = {
  searchParams: { q?: string; page?: string };
};

export default async function Books({ searchParams }: BooksPageProps) {
  const { q, page } = await searchParams;
  const pageNumber = Number(page) || 1;

  if (!q)
    return (
      <Link href="/" className="flex items-center gap-1">
        You need to search for a book <House size={18} />
      </Link>
    );

  return (
    <>
      <h1 className="text-4xl font-bold">Search result</h1>
      <h3 className="text-md text-gray-600 mt-2">
        Search for more books and add them to your reading list
      </h3>
      <SearchBook />
      <Suspense fallback={<BookResultSkeleton />}>
        <BookResult q={q} page={pageNumber} />
      </Suspense>
    </>
  );
}
