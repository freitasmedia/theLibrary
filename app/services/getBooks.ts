import { Book } from "../models/Book";

interface OpenLibraryBook {
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export async function getBooks(search: string): Promise<Book[]> {
  const response = await fetch(
    `https://openlibrary.org/search.json?q=${search}`,
  );

  const data = await response.json();

  return data.docs.map(
    (book: OpenLibraryBook): Book => ({
      title: book.title,
      author: book.author_name?.[0] || "Unknown Author",
      published: book.first_publish_year || "Unknown Year",
      coverId: book.cover_i || 0,
    }),
  );
}
