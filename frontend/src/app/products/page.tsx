"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, X } from "lucide-react";
import ProductGrid from "@/components/products/ProductGrid";
import { getProducts } from "@/lib/api";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { Product, ProductCategory } from "@/types";

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") as ProductCategory | null;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState<ProductCategory | undefined>(
    categoryParam || undefined
  );
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setCategory(categoryParam || undefined);
    setPage(1);
  }, [categoryParam]);

  useEffect(() => {
    setLoading(true);
    getProducts({ category, page, page_size: 12 })
      .then((res) => {
        setProducts(res.products);
        setTotal(res.total);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [category, page]);

  const categories = Object.entries(CATEGORY_LABELS) as [
    ProductCategory,
    string,
  ][];
  const totalPages = Math.ceil(total / 12);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="text-sm text-muted mb-4">
        <span>Home</span> <span className="mx-1">/</span>
        <span className="text-foreground font-medium">
          {category ? CATEGORY_LABELS[category] : "All Products"}
        </span>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          {category ? CATEGORY_LABELS[category] : "All Products"}
        </h1>
        <button
          className="lg:hidden flex items-center gap-1 text-sm text-muted border border-border rounded-lg px-3 py-1.5"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={16} />
          Filters
        </button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters */}
        <aside
          className={`${
            showFilters ? "block" : "hidden"
          } lg:block w-full lg:w-56 shrink-0 fixed lg:static inset-0 z-40 bg-white lg:bg-transparent p-4 lg:p-0 overflow-y-auto`}
        >
          <div className="flex items-center justify-between lg:hidden mb-4">
            <h3 className="font-bold">Filters</h3>
            <button onClick={() => setShowFilters(false)}>
              <X size={20} />
            </button>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-sm mb-3">Categories</h3>
            <button
              onClick={() => {
                setCategory(undefined);
                setPage(1);
                setShowFilters(false);
              }}
              className={`block w-full text-left text-sm py-1.5 px-2 rounded transition-colors ${
                !category
                  ? "bg-primary text-white"
                  : "hover:bg-cream text-foreground"
              }`}
            >
              All Products
            </button>
            {categories.map(([key, label]) => (
              <button
                key={key}
                onClick={() => {
                  setCategory(key);
                  setPage(1);
                  setShowFilters(false);
                }}
                className={`block w-full text-left text-sm py-1.5 px-2 rounded transition-colors ${
                  category === key
                    ? "bg-primary text-white"
                    : "hover:bg-cream text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse bg-cream rounded-lg aspect-[3/4]"
                />
              ))}
            </div>
          ) : (
            <>
              <p className="text-sm text-muted mb-4">
                {total} product{total !== 1 ? "s" : ""} found
              </p>
              <ProductGrid products={products} />

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                        page === i + 1
                          ? "bg-primary text-white"
                          : "bg-cream hover:bg-border text-foreground"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-gray-100 rounded-lg aspect-[3/4]"
              />
            ))}
          </div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
