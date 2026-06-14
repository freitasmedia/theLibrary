import { BookResult } from "@/app/components/BookResult";
import { House } from "lucide-react";
import Link from "next/link";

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

  return <BookResult q={q} page={pageNumber} />;
}
