import Link from "next/link";

type PaginationProps = {
  numberOfBooks: number;
  q: string;
  page: number;
};

export const Pagination = ({ numberOfBooks, q, page }: PaginationProps) => {
  const numberOfPages = Math.ceil((numberOfBooks ?? 0) / 12);

  return (
    <div className="flex items-center gap-4 text-sm text-gray-700">
      {page > 1 && (
        <Link href={{ pathname: "/books", query: { q, page: page - 1 } }}>
          Föregående
        </Link>
      )}

      <span>
        Sida {page} av {numberOfPages}
      </span>

      {page < numberOfPages && (
        <Link href={{ pathname: "/books", query: { q, page: page + 1 } }}>
          Nästa
        </Link>
      )}
    </div>
  );
};
