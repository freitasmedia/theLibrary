import { OpenLibraryResponse } from "../models/OpenLibraryResponse";

export async function fetchBooks(q: string, page: number) {
  const limit = 12;
  const offset = (page - 1) * limit;

  const response = await fetch(
    `https://openlibrary.org/search.json?q=${q}&limit=${limit}&offset=${offset}`,
  );
  return (await response.json()) as OpenLibraryResponse;
}
