"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ProductSearch } from "@/components/product-search";
import { ProductCard } from "@/components/product-card";
import { type ProductCategory, products } from "@/lib/data/products";

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");

  const categories: Array<"All" | ProductCategory> = [
    "All",
    "Electronics",
    "Accessories",
    "Bags",
  ];

  const q = query.trim();
  const normalizedQuery = q.toLowerCase();

  const filteredProducts = useMemo(() => {
    const bySearch = normalizedQuery
      ? products.filter((p) =>
          p.name.toLowerCase().includes(normalizedQuery)
        )
      : products;

    if (selectedCategory === "All") return bySearch;
    return bySearch.filter((p) => p.category === selectedCategory);
  }, [normalizedQuery, selectedCategory]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
          New season
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
          Everyday goods, considered details
        </h1>
        <p className="mt-3 text-stone-600 dark:text-stone-400">
          A small curated set of products — click through for full details and
          add items to your cart.
        </p>
      </div>

      <ProductSearch
        query={query}
        onQueryChange={setQuery}
        onClear={() => setQuery("")}
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(cat)}
              className={[
                "rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
                active
                  ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
                  : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-200 dark:hover:bg-stone-900",
              ].join(" ")}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-stone-600 dark:text-stone-400">
          {normalizedQuery || selectedCategory !== "All" ? (
            <>
              Showing{" "}
              <span className="font-semibold">{filteredProducts.length}</span>{" "}
              result{filteredProducts.length === 1 ? "" : "s"}
              {normalizedQuery ? (
                <>
                  {" "}
                  for <span className="font-semibold">{q}</span>
                </>
              ) : null}
              {selectedCategory !== "All" ? (
                <>
                  {" "}
                  in{" "}
                  <span className="font-semibold">{selectedCategory}</span>
                </>
              ) : null}
            </>
          ) : (
            <>Featured products</>
          )}
        </p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-stone-200 bg-white px-6 py-12 text-center dark:border-stone-800 dark:bg-stone-950">
          <p className="text-lg font-semibold text-stone-900 dark:text-stone-100">
            No products found
          </p>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Try a different name (e.g. “watch”, “lamp”, or “bag”).
          </p>
          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-stone-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
            >
              Back to all products
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
