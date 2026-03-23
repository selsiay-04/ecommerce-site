"use client";

import { useRef, useState } from "react";
import type { Product } from "@/lib/data/products";
import { useCart } from "@/lib/context/cart-context";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleClick() {
    addItem(product, 1);
    setAdded(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setAdded(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex h-11 items-center justify-center rounded-xl bg-stone-900 px-8 text-sm font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
    >
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
