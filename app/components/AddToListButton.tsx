"use client";

import { useState } from "react";
import { addToList } from "../actions/addToList";
import { OpenLibraryBook } from "../models/OpenLibraryBook";
import { Toast } from "./Toast";

type FavoriteButtonProps = {
  book: OpenLibraryBook;
};

export function AddToListButton({ book }: FavoriteButtonProps) {
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleAdd = async () => {
    try {
      const result = await addToList(book);
      if (result?.success) {
        setToast({ message: result.message, type: "success" });
      } else {
        setToast({
          message: result?.message ?? "Could not add book to reading list.",
          type: "error",
        });
      }
    } catch (error) {
      setToast({
        message: "Something wnet wrong. Please try again.",
        type: "error",
      });
    }

    window.setTimeout(() => setToast(null), 3000);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleAdd}
        className="mt-2 bg-[#a77f4a] hover:bg-[#8a6b3c] text-white font-bold py-2 px-2 rounded"
      >
        Add to reading list
      </button>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}
