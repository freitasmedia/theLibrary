import { BookResult } from "@/app/components/BookResult";

type BooksPageProps = {
  searchParams: { q?: string };
};

export default async function Books({ searchParams }: BooksPageProps) {
  const { q } = await searchParams;

  if (!q) return <p>You need to search for a book</p>;

  return <BookResult query={q} />;
}
