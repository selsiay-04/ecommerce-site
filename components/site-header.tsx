"use client";

import Link from "next/link";
import { useCart } from "@/lib/context/cart-context";

export function SiteHeader() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur-md dark:border-stone-700/80 dark:bg-stone-950/90">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-stone-900 dark:text-stone-100"
        >
          Northline
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-stone-400">
          <Link
            href="/"
            className="transition-colors hover:text-stone-900 dark:hover:text-stone-100"
          >
            Shop
          </Link>
          <Link
            href="/cart"
            className="relative transition-colors hover:text-stone-900 dark:hover:text-stone-100"
          >
            Cart
            {itemCount > 0 && (
              <span className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-stone-900 px-1 text-[10px] font-semibold text-white dark:bg-stone-100 dark:text-stone-900">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
