"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "../lib/db";
import { readingListBook } from "../schemas/readingListBookSchema";

export async function removeFromList(bookKey: string) {
  await connectDB();

  await readingListBook.findOneAndDelete({ key: bookKey });

  revalidatePath("/reading-list");
}
