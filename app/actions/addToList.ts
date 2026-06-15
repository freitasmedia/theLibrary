"use server";
import { bookValidation } from "../lib/bookValidation";
import { connectDB } from "../lib/db";
import { OpenLibraryBook } from "../models/OpenLibraryBook";
import { readingListBook } from "../schemas/readingListBookSchema";

export async function addToList(book: OpenLibraryBook) {
  if (!bookValidation(book)) {
    throw new Error("Invalid book data");
  }
  await connectDB();

  const existing = await readingListBook.findOne({ key: book.key });
  if (existing) {
    return;
  }

  const safeBook = {
    key: book.key,
    title: book.title,
    author_name: book.author_name ?? [],
    first_publish_year: book.first_publish_year,
    cover_i: book.cover_i,
  };

  await readingListBook.create(safeBook);
}
