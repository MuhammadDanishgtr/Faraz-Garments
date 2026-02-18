"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { getProduct } from "@/lib/api";
import { adminUpdateProduct } from "@/lib/adminApi";
import type { Product, UpdateProductRequest } from "@/types";

export default function EditProductPage() {
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const p = await getProduct(id);
        setProduct(p);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const handleSubmit = async (data: Record<string, unknown>) => {
    await adminUpdateProduct(id, data as unknown as UpdateProductRequest);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-700" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12 text-gray-500">Product not found</div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Edit Product</h1>
      <ProductForm
        initialData={product}
        onSubmit={handleSubmit}
        submitLabel="Update Product"
      />
    </div>
  );
}
