import { SearchBook } from "./components/SearchBook";
import "./globals.css";

export default function Home() {
  return (
    <>
      <h1 className="text-4xl font-bold mt-8">Welcome to The Library</h1>
      <h3 className="text-md text-gray-600 mt-2">
        Search for books and add them to your reading list
      </h3>

      <div>
        <SearchBook />
      </div>
    </>
  );
}
