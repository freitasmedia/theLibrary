"use server";
import { connectDB } from "../lib/db";
import { OpenLibraryBook } from "../models/OpenLibraryBook";
import { FavoriteBook } from "../schemas/favoriteBookSchema";

export async function addFavorite(book: OpenLibraryBook) {
  await connectDB();

  await FavoriteBook.create(book);
}
