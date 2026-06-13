"use client";

import { addFavorite } from "../actions/addFavorite";
import { OpenLibraryBook } from "../models/OpenLibraryBook";

type favoriteButtonProps = {
  book: OpenLibraryBook;
};

export function AddToFavoritesButton({ book }: favoriteButtonProps) {
  return (
    <>
      <button
        onClick={async () => {
          await addFavorite(book);
        }}
        className="mt-2 bg-[#a77f4a] hover:bg-[#8a6b3c] text-white font-bold py-2 px-2 rounded"
      >
        Add to reading list
      </button>
    </>
  );
}
