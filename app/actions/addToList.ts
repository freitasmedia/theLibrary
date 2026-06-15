"use server";
import { connectDB } from "../lib/db";
import { OpenLibraryBook } from "../models/OpenLibraryBook";
import { readingListBook } from "../schemas/readingListBookSchema";

export async function addToList(book: OpenLibraryBook) {
  await connectDB();

  await readingListBook.create(book);
}
