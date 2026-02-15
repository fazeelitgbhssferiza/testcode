"use client";

import ProductCard from "./ProductCard";

export default function BestSellers({ products}) {
  const items = Array.isArray(products) ? products : [];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-6">
      <h1 className="text-2xl font-semibold mb-4">Best Sellers</h1>

      {items.length === 0 ? (
        <p className="text-gray-500">No products available.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </section>
  );
}
