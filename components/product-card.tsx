import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/data/products";

function formatPrice(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-stone-800 dark:bg-stone-900"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-stone-800">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="font-semibold text-stone-900 dark:text-stone-100">
          {product.name}
        </h2>
        <p className="line-clamp-2 text-sm text-stone-600 dark:text-stone-400">
          {product.description}
        </p>
        <p className="mt-auto pt-2 text-sm font-medium text-stone-900 dark:text-stone-100">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
