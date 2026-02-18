"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { Product, ProductCategory } from "@/types";

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: Record<string, unknown>) => Promise<void>;
  submitLabel: string;
}

export default function ProductForm({
  initialData,
  onSubmit,
  submitLabel,
}: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [priceRupees, setPriceRupees] = useState(
    initialData ? String(initialData.price / 100) : ""
  );
  const [compareAtPriceRupees, setCompareAtPriceRupees] = useState(
    initialData?.compare_at_price
      ? String(initialData.compare_at_price / 100)
      : ""
  );
  const [category, setCategory] = useState<ProductCategory>(
    initialData?.category || "men_shalwar_kameez"
  );
  const [images, setImages] = useState<string[]>(initialData?.images || [""]);
  const [sizes, setSizes] = useState<string[]>(
    initialData?.sizes?.length ? initialData.sizes : [""]
  );
  const [colors, setColors] = useState<string[]>(
    initialData?.colors?.length ? initialData.colors : [""]
  );
  const [fabric, setFabric] = useState(initialData?.fabric || "");
  const [stockQuantity, setStockQuantity] = useState(
    initialData ? String(initialData.stock_quantity) : "0"
  );
  const [inStock, setInStock] = useState(initialData?.in_stock ?? true);
  const [featured, setFeatured] = useState(initialData?.featured ?? false);
  const [tags, setTags] = useState<string[]>(
    initialData?.tags?.length ? initialData.tags : [""]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const price = Math.round(parseFloat(priceRupees) * 100);
      const compare_at_price = compareAtPriceRupees
        ? Math.round(parseFloat(compareAtPriceRupees) * 100)
        : null;

      await onSubmit({
        name,
        description,
        price,
        compare_at_price,
        category,
        images: images.filter((i) => i.trim()),
        sizes: sizes.filter((s) => s.trim()),
        colors: colors.filter((c) => c.trim()),
        fabric,
        stock_quantity: parseInt(stockQuantity) || 0,
        in_stock: inStock,
        featured,
        tags: tags.filter((t) => t.trim()),
      });
      router.push("/admin/products");
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const addToList = (
    list: string[],
    setList: (v: string[]) => void
  ) => {
    setList([...list, ""]);
  };

  const removeFromList = (
    list: string[],
    setList: (v: string[]) => void,
    index: number
  ) => {
    setList(list.filter((_, i) => i !== index));
  };

  const updateList = (
    list: string[],
    setList: (v: string[]) => void,
    index: number,
    value: string
  ) => {
    const updated = [...list];
    updated[index] = value;
    setList(updated);
  };

  const inputClass =
    "w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary";
  const labelClass = "block text-sm font-medium mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div>
        <label className={labelClass}>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
          required
        />
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={`${inputClass} h-24 resize-none`}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Price (Rs.)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={priceRupees}
            onChange={(e) => setPriceRupees(e.target.value)}
            className={inputClass}
            required
          />
        </div>
        <div>
          <label className={labelClass}>Compare at Price (Rs.)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={compareAtPriceRupees}
            onChange={(e) => setCompareAtPriceRupees(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProductCategory)}
            className={`${inputClass} bg-white`}
          >
            {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Fabric</label>
          <input
            type="text"
            value={fabric}
            onChange={(e) => setFabric(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Stock Quantity</label>
          <input
            type="number"
            min="0"
            value={stockQuantity}
            onChange={(e) => setStockQuantity(e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="flex items-end gap-6 pb-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={inStock}
              onChange={(e) => setInStock(e.target.checked)}
              className="rounded"
            />
            In Stock
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="rounded"
            />
            Featured
          </label>
        </div>
      </div>

      {/* Image URLs */}
      <div>
        <label className={labelClass}>Image URLs</label>
        {images.map((img, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              type="text"
              value={img}
              onChange={(e) => updateList(images, setImages, i, e.target.value)}
              className={inputClass}
              placeholder="/images/products/..."
            />
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => removeFromList(images, setImages, i)}
                className="text-red-500 hover:text-red-700 px-2 text-sm"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => addToList(images, setImages)}
          className="text-primary hover:text-primary-dark text-sm font-medium"
        >
          + Add Image
        </button>
      </div>

      {/* Sizes */}
      <div>
        <label className={labelClass}>Sizes</label>
        {sizes.map((size, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              type="text"
              value={size}
              onChange={(e) => updateList(sizes, setSizes, i, e.target.value)}
              className={inputClass}
              placeholder="e.g. S, M, L, XL"
            />
            {sizes.length > 1 && (
              <button
                type="button"
                onClick={() => removeFromList(sizes, setSizes, i)}
                className="text-red-500 hover:text-red-700 px-2 text-sm"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => addToList(sizes, setSizes)}
          className="text-primary hover:text-primary-dark text-sm font-medium"
        >
          + Add Size
        </button>
      </div>

      {/* Colors */}
      <div>
        <label className={labelClass}>Colors</label>
        {colors.map((color, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              type="text"
              value={color}
              onChange={(e) =>
                updateList(colors, setColors, i, e.target.value)
              }
              className={inputClass}
              placeholder="e.g. White, Navy Blue"
            />
            {colors.length > 1 && (
              <button
                type="button"
                onClick={() => removeFromList(colors, setColors, i)}
                className="text-red-500 hover:text-red-700 px-2 text-sm"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => addToList(colors, setColors)}
          className="text-primary hover:text-primary-dark text-sm font-medium"
        >
          + Add Color
        </button>
      </div>

      {/* Tags */}
      <div>
        <label className={labelClass}>Tags</label>
        {tags.map((tag, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              type="text"
              value={tag}
              onChange={(e) => updateList(tags, setTags, i, e.target.value)}
              className={inputClass}
              placeholder="e.g. formal, cotton"
            />
            {tags.length > 1 && (
              <button
                type="button"
                onClick={() => removeFromList(tags, setTags, i)}
                className="text-red-500 hover:text-red-700 px-2 text-sm"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => addToList(tags, setTags)}
          className="text-primary hover:text-primary-dark text-sm font-medium"
        >
          + Add Tag
        </button>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="bg-primary hover:bg-primary-dark disabled:bg-muted text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          {loading ? "Saving..." : submitLabel}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/products")}
          className="border border-border hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
