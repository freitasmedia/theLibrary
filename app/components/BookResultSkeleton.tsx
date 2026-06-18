export function BookResultSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="grid grid-cols-2 gap-4 p-4 md:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col items-center rounded border border-mist-500 p-3 shadow-lg"
          >
            <div className="h-55 w-37.5 rounded bg-gray-200" />
            <div className="mt-3 h-4 w-5/6 rounded bg-gray-200" />
            <div className="mt-2 h-3 w-2/3 rounded bg-gray-200" />
            <div className="mt-2 h-3 w-1/3 rounded bg-gray-200" />
            <div className="mt-4 h-9 w-full rounded-md bg-gray-200" />
          </div>
        ))}
      </div>

      <div className="flex justify-center py-4">
        <div className="h-10 w-48 rounded-md bg-gray-200" />
      </div>
    </div>
  );
}