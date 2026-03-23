"use client";

type ProductSearchProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onClear: () => void;
};

export function ProductSearch({
  query,
  onQueryChange,
  onClear,
}: ProductSearchProps) {
  const q = query.trim();

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="w-full max-w-md">
        <label htmlFor="search" className="sr-only">
          Search products by name
        </label>
        <div className="flex gap-2">
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search products..."
            className="h-11 w-full rounded-xl border border-stone-200 bg-white px-4 text-sm text-stone-900 outline-none placeholder:text-stone-400 focus:border-stone-300 focus:ring-2 focus:ring-stone-200 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:ring-stone-900"
          />
        </div>
      </div>

      {q && (
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-stone-600 underline-offset-4 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
        >
          Clear search
        </button>
      )}
    </div>
  );
}

