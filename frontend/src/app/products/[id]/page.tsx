"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ShoppingBag, Minus, Plus, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getProduct } from "@/lib/api";
import { useCart } from "@/hooks/useCart";
import { formatPKR, getDiscountPercent } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { Product } from "@/types";

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { addItem, openDrawer } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    getProduct(id)
      .then((p) => {
        setProduct(p);
        if (p.sizes.length > 0) setSelectedSize(p.sizes[0]);
        if (p.colors.length > 0) setSelectedColor(p.colors[0]);
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="animate-pulse bg-cream rounded-lg aspect-square" />
          <div className="space-y-4">
            <div className="animate-pulse bg-cream h-8 w-3/4 rounded" />
            <div className="animate-pulse bg-cream h-6 w-1/4 rounded" />
            <div className="animate-pulse bg-cream h-20 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
        <p className="text-muted mb-4">
          The product you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/products" className="text-primary hover:underline">
          Browse all products
        </Link>
      </div>
    );
  }

  const discount = product.compare_at_price
    ? getDiscountPercent(product.price, product.compare_at_price)
    : 0;

  const handleAddToCart = () => {
    addItem({
      product_id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      size: selectedSize || undefined,
      color: selectedColor || undefined,
      image_url: product.images[0] || "",
    });
    openDrawer();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="text-sm text-muted mb-6 flex items-center gap-2">
        <Link
          href="/products"
          className="flex items-center gap-1 hover:text-primary transition-colors"
        >
          <ArrowLeft size={14} />
          Products
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image */}
        <div className="aspect-square bg-cream rounded-lg flex items-center justify-center relative">
          <span className="text-muted text-lg">{product.name}</span>
          {discount > 0 && (
            <span className="absolute top-4 left-4 bg-gold text-white text-sm px-3 py-1 rounded-full font-medium">
              -{discount}%
            </span>
          )}
        </div>

        {/* Details */}
        <div>
          <p className="text-sm text-muted mb-1">
            {CATEGORY_LABELS[product.category]}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-primary">
              {formatPKR(product.price)}
            </span>
            {product.compare_at_price && (
              <span className="text-lg text-muted line-through">
                {formatPKR(product.compare_at_price)}
              </span>
            )}
          </div>

          <p className="text-muted leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Fabric */}
          {product.fabric && (
            <div className="mb-4">
              <span className="text-sm font-medium text-foreground">
                Fabric:{" "}
              </span>
              <span className="text-sm text-muted">{product.fabric}</span>
            </div>
          )}

          {/* Sizes */}
          {product.sizes.length > 0 && (
            <div className="mb-4">
              <p className="text-sm font-medium text-foreground mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${
                      selectedSize === size
                        ? "border-primary bg-primary text-white"
                        : "border-border hover:border-primary text-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Colors */}
          {product.colors.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-foreground mb-2">Color</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${
                      selectedColor === color
                        ? "border-primary bg-primary text-white"
                        : "border-border hover:border-primary text-foreground"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to cart */}
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-cream transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-cream transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!product.in_stock}
              className="flex-1 bg-primary hover:bg-primary-dark disabled:bg-muted text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <ShoppingBag size={18} />
              {product.in_stock ? "Add to Cart" : "Out of Stock"}
            </button>
          </div>

          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-cream text-muted px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
