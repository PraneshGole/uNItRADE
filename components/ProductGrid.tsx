"use client";

import { useState } from "react";
import { Product } from "@/lib/data";
import ProductCard from "./ProductCard";

type SortOption = "newest" | "price-low" | "price-high";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  const [sort, setSort] = useState<SortOption>("newest");

  const sorted = [...products].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
  });

  return (
    <section className="max-w-6xl mx-auto px-6 pt-8 pb-16">
      {/* Header row */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-green-900">
          <span className="w-1 h-5 bg-green-600 rounded-full inline-block" />
          Listings{" "}
          <span className="text-sm font-medium text-gray-400">
            {products.length} item{products.length !== 1 ? "s" : ""}
          </span>
        </h2>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className="px-3 py-2 border-2 border-gray-200 rounded-lg text-sm text-gray-600 bg-white font-medium outline-none focus:border-green-500 cursor-pointer"
        >
          <option value="newest">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Grid */}
      {sorted.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {sorted.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center text-gray-400">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-lg font-semibold">No items found</p>
          <p className="text-sm mt-1">Try a different category or search term</p>
        </div>
      )}
    </section>
  );
}
