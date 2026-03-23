"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/context/cart-context";

function formatPrice(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export default function CartPage() {
  const { lines, setQuantity, removeItem, subtotal } = useCart();

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
          Your cart is empty
        </h1>
        <p className="mt-2 text-stone-600 dark:text-stone-400">
          Browse the shop and add something you like.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center justify-center rounded-xl bg-stone-900 px-6 text-sm font-semibold text-white dark:bg-stone-100 dark:text-stone-900"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100 sm:text-3xl">
        Cart
      </h1>
      <ul className="mt-8 flex flex-col gap-4">
        {lines.map(({ product, quantity }) => (
          <li
            key={product.id}
            className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm dark:border-stone-800 dark:bg-stone-950 sm:flex-row sm:items-center sm:p-5"
          >
            <Link
              href={`/products/${product.id}`}
              className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:h-24 sm:w-32 dark:bg-stone-800"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="128px"
              />
            </Link>
            <div className="min-w-0 flex-1">
              <Link
                href={`/products/${product.id}`}
                className="font-semibold text-stone-900 dark:text-stone-100"
              >
                {product.name}
              </Link>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                {formatPrice(product.price)} each
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <div className="flex items-center rounded-xl border border-stone-200 dark:border-stone-700">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  className="px-3 py-2 text-lg leading-none text-stone-600 hover:bg-stone-50 dark:text-stone-400 dark:hover:bg-stone-800"
                  onClick={() => setQuantity(product.id, quantity - 1)}
                >
                  −
                </button>
                <span className="min-w-10 text-center text-sm font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  className="px-3 py-2 text-lg leading-none text-stone-600 hover:bg-stone-50 dark:text-stone-400 dark:hover:bg-stone-800"
                  onClick={() => setQuantity(product.id, quantity + 1)}
                >
                  +
                </button>
              </div>
              <div className="min-w-[6.5rem] text-right">
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Line total
                </p>
                <p className="mt-1 text-sm font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                  {formatPrice(product.price * quantity)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeItem(product.id)}
                className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-600 transition-colors hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300 dark:hover:bg-stone-900"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col items-end gap-4">
        <div className="w-full max-w-xs rounded-3xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-950">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-stone-600 dark:text-stone-400">
              Total
            </span>
            <span className="text-3xl font-semibold tabular-nums text-stone-900 dark:text-stone-100">
              {formatPrice(subtotal)}
            </span>
          </div>
          <p className="mt-2 text-xs text-stone-500 dark:text-stone-500">
            Taxes and shipping calculated at checkout.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex h-11 w-full max-w-xs items-center justify-center rounded-xl bg-stone-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
