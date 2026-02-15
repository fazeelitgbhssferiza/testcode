"use client";

import { useEffect, useState } from "react";
import TopBrand from "./components/TopBrand";
import BestSellers from "./components/BestSellers";
import { apiRequest } from "./authservice/page";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Fetch products from backend
        const data = await apiRequest("/products", { method: "GET" });

        // Ensure data is an array
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (data?.products && Array.isArray(data.products)) {
          setProducts(data.products);
        } else {
          console.error("Unexpected products format:", data);
          setProducts([]);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-16">
        {/* Top Brands Section */}
        <TopBrand products={products} />

        {/* Best Sellers Section */}
        <BestSellers products={products} />
      </main>
    </div>
  );
}
