"use client";
import { use, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import SidebarLayout from "@/components/sidebarlayout";

interface Product {
  id: number;
  productName: string;
  productVariant: string;
  productPrice: number;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // unwrap route param
  const { id } = use(params);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(
          "https://6776992512a55a9a7d0c4868.mockapi.io/products"
        );
        if (!res.ok) throw new Error("Failed to fetch products");
        const data: Product[] = await res.json();
        const found = data.find((p) => String(p.id) === id);
        setProduct(found ?? null);
      } catch (err) {
        console.error(err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return (
    <SidebarLayout>
      <div className="w-full max-w-2xl mx-auto p-6">
        {loading && (
          <div className="card shadow-custom rounded-2xl p-8 text-center">
            Loading product…
          </div>
        )}

        {!loading && !product && notFound()}

        {!loading && product && (
          <div className="space-y-6">
            {/* Product Details */}
            <div className="card shadow-custom rounded-2xl p-8 text-center">
              <h1 className="text-3xl font-bold mb-4">{product.productName}</h1>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-base">
                <div className="card rounded-xl p-4 shadow-custom">
                  <span className="font-semibold block">ID</span>
                  <span className="opacity-80">{product.id}</span>
                </div>
                <div className="card rounded-xl p-4 shadow-custom">
                  <span className="font-semibold block">Variant</span>
                  <span className="opacity-80">{product.productVariant}</span>
                </div>
                <div className="card rounded-xl p-4 shadow-custom">
                  <span className="font-semibold block">Price</span>
                  <span className="opacity-80">${product.productPrice}</span>
                </div>
              </div>
            </div>

            {/* Update Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                setProduct({
                  ...product,
                  productName:
                    (formData.get("name") as string) ?? product.productName,
                  productVariant:
                    (formData.get("variant") as string) ?? product.productVariant,
                  productPrice:
                    Number(formData.get("price")) ?? product.productPrice,
                });
                setShowSuccess(true);
              }}
              className="card shadow-custom rounded-2xl p-6"
            >
              <h2 className="text-xl font-semibold mb-4">Update Product</h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Product Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    defaultValue={product.productName}
                    className="w-full rounded-lg px-3 py-2 bg-transparent border border-black/10 focus:border-blue-400 outline-none transition text-inherit placeholder:opacity-60"
                    placeholder="Enter name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Variant</label>
                  <input
                    type="text"
                    name="variant"
                    defaultValue={product.productVariant}
                    className="w-full rounded-lg px-3 py-2 bg-transparent border border-black/10 focus:border-blue-400 outline-none transition text-inherit placeholder:opacity-60"
                    placeholder="Enter variant"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Price</label>
                  <input
                    type="number"
                    name="price"
                    step="0.01"
                    defaultValue={product.productPrice}
                    className="w-full rounded-lg px-3 py-2 bg-transparent border border-black/10 focus:border-blue-400 outline-none transition text-inherit placeholder:opacity-60"
                    placeholder="0.00"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn w-full py-2 rounded-xl cursor-pointer font-semibold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center px-4"
          aria-live="polite"
          role="status"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Modal card */}
          <div className="relative card shadow-custom rounded-2xl p-6 w-full max-w-sm text-center z-10">
            <h3 className="text-xl font-semibold">Changes saved successfully</h3>
            <p className="mt-2 opacity-80">Your product has been updated.</p>

            <div className="mt-4 flex justify-center">
              <button
                onClick={() => setShowSuccess(false)}
                className="btn px-4 cursor-pointer py-2 rounded-xl font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </SidebarLayout>
  );
}
