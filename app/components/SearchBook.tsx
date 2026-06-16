export const SearchBook = () => {
  return (
    <form action={"/books"} method="GET" className="flex gap-2">
      <input
        type="text"
        name="q"
        required
        placeholder="Search for book or author"
        className="flex-1 rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#8a6b3c]"
      />
      <button className="rounded-md bg-[#a77f4a] px-4 py-2 text-white hover:bg-[#8a6b3c] transition-colors">
        Search
      </button>
    </form>
  );
};
