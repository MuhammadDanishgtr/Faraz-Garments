"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatPKR, getDiscountPercent } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, openDrawer } = useCart();
  const discount = product.compare_at_price
    ? getDiscountPercent(product.price, product.compare_at_price)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      product_id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      size: product.sizes[0] || undefined,
      color: product.colors[0] || undefined,
      image_url: product.images[0] || "",
    });
    openDrawer();
  };

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block bg-white rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow"
    >
      {/* Image */}
      <div className="aspect-[3/4] bg-cream relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-muted text-sm">
          {product.name}
        </div>
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-gold text-white text-xs px-2 py-0.5 rounded-full font-medium">
            -{discount}%
          </span>
        )}
        {!product.in_stock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-foreground px-3 py-1 rounded text-sm font-medium">
              Out of Stock
            </span>
          </div>
        )}
        <button
          onClick={handleAddToCart}
          disabled={!product.in_stock}
          className="absolute bottom-2 right-2 bg-primary text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary-dark disabled:opacity-50"
        >
          <ShoppingBag size={18} />
        </button>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs text-muted mb-1">
          {CATEGORY_LABELS[product.category] || product.category}
        </p>
        <h3 className="font-medium text-sm text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-bold text-primary">
            {formatPKR(product.price)}
          </span>
          {product.compare_at_price && (
            <span className="text-muted text-xs line-through">
              {formatPKR(product.compare_at_price)}
            </span>
          )}
        </div>
        {product.fabric && (
          <p className="text-xs text-muted mt-1">{product.fabric}</p>
        )}
      </div>
    </Link>
  );
}
