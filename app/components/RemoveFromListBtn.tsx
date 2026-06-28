"use client";

import { removeFromList } from "../actions/removeFromList";

type RemoveFromListBtnProps = {
  bookKey: string;
};

export function RemoveFromListBtn({ bookKey }: RemoveFromListBtnProps) {
  return (
    <>
      <button
        type="button"
        onClick={() => removeFromList(bookKey)}
        className="mt-2 bg-[#ba3333] hover:bg-[#50201a] text-white font-bold py-2 px-2 rounded"
      >
        Remove
      </button>
    </>
  );
}
