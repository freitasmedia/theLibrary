import Link from "next/link";

type PaginationProps = {
  numberOfBooks: number;
  q?: string;
  page: number;
  pathname: string;
};

export const Pagination = ({
  numberOfBooks,
  q,
  page,
  pathname,
}: PaginationProps) => {
  const numberOfPages = Math.ceil((numberOfBooks ?? 0) / 12);

  return (
    <div className="flex items-center gap-4 text-sm text-gray-700">
      {page > 1 && (
        <Link href={{ pathname, query: { q, page: page - 1 } }}>
          Föregående
        </Link>
      )}

      <span>
        Sida {page} av {numberOfPages}
      </span>

      {page < numberOfPages && (
        <Link href={{ pathname, query: { q, page: page + 1 } }}>Nästa</Link>
      )}
    </div>
  );
};
