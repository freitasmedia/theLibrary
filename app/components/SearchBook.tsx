export const SearchBook = () => {
  return (
    <form action={"/books"} method="GET">
      <input type="text" name="q" />
      <button>Search</button>
    </form>
  );
};
