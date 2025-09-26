"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import SidebarLayout from "@/components/sidebarlayout";

interface Product {
  id: string | number;
  productName?: string;
  productVariant?: string;
  productPrice?: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://6776992512a55a9a7d0c4868.mockapi.io/products");
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <SidebarLayout>
      <section className="w-full max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6 text-center">All Products</h1>

        {loading ? (
          <div className="flex items-center justify-center py-20 opacity-80">
            <span>Loading products…</span>
          </div>
        ) : products.length === 0 ? (
          <div className="flex items-center justify-center py-20 opacity-80">
            <span>No products found.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="card group rounded-2xl p-5 shadow-lg hover:shadow-2xl transform transition duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-semibold">
                    {product.productName ?? "Unnamed product"}
                  </h2>
                  {product.productVariant && (
                    <span className="text-xs opacity-70 group-hover:opacity-100 transition">
                      {product.productVariant}
                    </span>
                  )}
                </div>

                <div className="mt-3 text-xl font-bold">
                  {typeof product.productPrice === "number"
                    ? `$${product.productPrice.toFixed(2)}`
                    : "—"}
                </div>

                <p className="mt-2 text-sm opacity-60">Click to view details</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </SidebarLayout>
  );
}
