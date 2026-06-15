import { OpenLibraryBook } from "../models/OpenLibraryBook";

export function bookValidation(book: OpenLibraryBook) {
  if (!book || typeof book !== "object") return false;
  if (!book.key || typeof book.key !== "string") return false;
  if (!book.title || typeof book.title !== "string") return false;

  if (book.author_name !== undefined) {
    if (!Array.isArray(book.author_name)) return false;
    if (!book.author_name.every((author) => typeof author === "string"))
      return false;
  }

  if (
    book.first_publish_year !== undefined &&
    typeof book.first_publish_year !== "number"
  )
    return false;
  if (book.cover_i !== undefined && typeof book.cover_i !== "number")
    return false;

  return true;
}
