"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Truck, Shield, CreditCard } from "lucide-react";
import ProductGrid from "@/components/products/ProductGrid";
import { getFeaturedProducts } from "@/lib/api";
import type { Product } from "@/types";

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProducts()
      .then(setFeatured)
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzAgMEwzMCA2ME0wIDMwTDYwIDMwIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] bg-repeat" />
        </div>
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-gold text-white text-sm font-medium rounded-full mb-4">
              New Arrivals
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Premium Pakistani
              <br />
              <span className="text-gold">Fashion</span> Collection
            </h1>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Discover exquisite shalwar kameez, kurta, unstitched lawn, and
              luxury bridal wear. Crafted with tradition, designed for today.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link
                href="/products?category=women_unstitched"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-colors border border-white/30"
              >
                Women&apos;s Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-cream py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <Truck className="text-primary" size={22} />
              </div>
              <div>
                <p className="font-medium text-sm">Free Delivery</p>
                <p className="text-xs text-muted">On orders above Rs. 3,000</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <Shield className="text-primary" size={22} />
              </div>
              <div>
                <p className="font-medium text-sm">Quality Guarantee</p>
                <p className="text-xs text-muted">7-day easy returns</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <CreditCard className="text-primary" size={22} />
              </div>
              <div>
                <p className="font-medium text-sm">Secure Payments</p>
                <p className="text-xs text-muted">
                  JazzCash, EasyPaisa & COD
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Featured Products
            </h2>
            <p className="text-muted text-sm mt-1">
              Handpicked selections for you
            </p>
          </div>
          <Link
            href="/products"
            className="text-primary hover:text-primary-dark text-sm font-medium flex items-center gap-1"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-cream rounded-lg aspect-[3/4]"
              />
            ))}
          </div>
        ) : (
          <ProductGrid products={featured} />
        )}
      </section>

      {/* Categories */}
      <section className="bg-cream py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: "Men's Shalwar Kameez", cat: "men_shalwar_kameez", color: "bg-primary" },
              { label: "Women's Unstitched", cat: "women_unstitched", color: "bg-primary-dark" },
              { label: "Women's Ready to Wear", cat: "women_ready_to_wear", color: "bg-primary-light" },
              { label: "Kids Collection", cat: "kids_boys", color: "bg-gold" },
              { label: "Luxury & Bridal", cat: "women_luxury", color: "bg-primary" },
              { label: "Accessories", cat: "accessories", color: "bg-primary-dark" },
            ].map(({ label, cat, color }) => (
              <Link
                key={cat}
                href={`/products?category=${cat}`}
                className={`${color} text-white rounded-lg p-6 md:p-8 flex items-end hover:opacity-90 transition-opacity min-h-32`}
              >
                <span className="font-semibold text-lg">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
