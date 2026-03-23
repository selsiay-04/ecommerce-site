import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { getProductById, products } from "@/lib/data/products";

function formatPrice(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

type Props = { params: Promise<{ id: string }> };

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <Link
        href="/"
        className="mb-8 inline-flex items-center text-sm font-medium text-stone-600 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
      >
        ← Back to shop
      </Link>
      <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-sm dark:border-stone-800 dark:bg-stone-800 lg:sticky lg:top-20">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 60vw"
            priority
          />
        </div>

        <div className="flex flex-col">
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
              {product.category}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-stone-600 dark:text-stone-400">
              {product.description}
            </p>
            <div className="mt-6 flex items-end justify-between gap-4 border-t border-stone-200 pt-6 dark:border-stone-800">
              <div>
                <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Price
                </p>
                <p className="mt-1 text-3xl font-semibold text-stone-900 dark:text-stone-100">
                  {formatPrice(product.price)}
                </p>
              </div>
              <AddToCartButton product={product} />
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-100">
              Product details
            </h2>
            <p className="mt-4 leading-8 text-stone-600 dark:text-stone-400">
              {product.longDescription}
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-stone-600 dark:text-stone-400 sm:grid-cols-2">
              <li className="rounded-xl bg-stone-50 px-4 py-3 dark:bg-stone-800">
                Free shipping over $100
              </li>
              <li className="rounded-xl bg-stone-50 px-4 py-3 dark:bg-stone-800">
                30-day returns
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
