"use client";

import Image from "next/image";

export default function ProductCard({ p }) {
  if (!p) return null;
  
  const star = <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="gold"
    className="inline-block mr-1">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>;
  return (
    <div className="grid grid-cols-1 bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition duration-300">
      {/* Product Image */}
      <div className="relative w-full h-40">
        {p.image ? (
          <Image
            src={p.image}
            alt={p.title || "Product Image"}
            fill
            className="object-cover rounded-lg"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 rounded-lg" />
        )}
      </div>

      {/* Product Title */}
      <h4 className="mt-3 text-sm font-semibold text-gray-800 line-clamp-2">
        {p.title || "Unnamed Product"}
      </h4>

      {/* Price & Discount */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-indigo-600">
            ${p.price ?? 0}
          </span>
          {p.oldPrice && (
            <span className="text-sm line-through text-gray-400">
              ${p.oldPrice}
            </span>
          )}
        </div>
        {p.discount && (
          <span className="text-sm bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-semibold">
            {p.discount}
          </span>
        )}
      </div>

      {/* Ratings */}
      {p.rate && (
        <div className="mt-1 text-sm text-gray-500">
          <p>{star} {p.rate} ({p.reviews ?? 0} reviews)</p>
        </div>
      )}

    </div>
  );
}
