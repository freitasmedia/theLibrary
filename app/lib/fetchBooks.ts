import { OpenLibraryResponse } from "../models/OpenLibraryResponse";

export async function fetchBooks(q: string, page: number) {
  const limit = 12;
  const offset = (page - 1) * limit;
  const encodedQuery = encodeURIComponent(q);

  const response = await fetch(
    `https://openlibrary.org/search.json?q=${encodedQuery}&limit=${limit}&offset=${offset}`,
  );
  try {
    if (!response.ok) {
      throw new Error("Failed to fetch books from Open Library");
    }

    return (await response.json()) as OpenLibraryResponse;
  } catch (error) {
    throw error;
  }
}
