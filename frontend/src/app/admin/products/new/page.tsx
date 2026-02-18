"use client";

import ProductForm from "@/components/admin/ProductForm";
import { adminCreateProduct } from "@/lib/adminApi";
import type { CreateProductRequest } from "@/types";

export default function NewProductPage() {
  const handleSubmit = async (data: Record<string, unknown>) => {
    await adminCreateProduct(data as unknown as CreateProductRequest);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">New Product</h1>
      <ProductForm onSubmit={handleSubmit} submitLabel="Create Product" />
    </div>
  );
}
