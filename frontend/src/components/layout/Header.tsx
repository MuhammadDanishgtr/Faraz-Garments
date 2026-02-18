"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Menu, X, Search, Package } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { CATEGORY_LABELS } from "@/lib/constants";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { itemCount, toggleDrawer } = useCartStore();

  const categories = Object.entries(CATEGORY_LABELS);
  const menCategories = categories.filter(([k]) => k.startsWith("men_"));
  const womenCategories = categories.filter(([k]) => k.startsWith("women_"));
  const otherCategories = categories.filter(
    ([k]) => k.startsWith("kids_") || k === "accessories"
  );

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      {/* Top bar */}
      <div className="bg-primary text-white text-center text-sm py-1.5 px-4">
        Free shipping on orders above Rs. 3,000 | Delivering across Pakistan
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2 -ml-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-primary leading-tight">
              Faraz Garments
            </h1>
            <p className="text-xs text-muted -mt-0.5">Pakistani Fashion</p>
          </div>
        </Link>

        {/* Search (desktop) */}
        <div className="hidden lg:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              size={18}
            />
            <input
              type="text"
              placeholder="Search shalwar kameez, kurta, lawn..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-sm"
            />
          </div>
        </div>

        {/* Cart */}
        <button
          onClick={toggleDrawer}
          className="relative p-2 hover:bg-cream rounded-lg transition-colors"
        >
          <ShoppingBag size={24} className="text-primary" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-gold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {itemCount}
            </span>
          )}
        </button>
      </div>

      {/* Desktop navigation */}
      <nav className="hidden lg:block border-t border-border">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center gap-8 text-sm">
            <li>
              <Link
                href="/products"
                className="block py-3 text-foreground hover:text-primary font-medium transition-colors"
              >
                All Products
              </Link>
            </li>
            <li className="group relative">
              <span className="block py-3 text-foreground hover:text-primary font-medium transition-colors cursor-pointer">
                Men
              </span>
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-b-lg py-2 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                {menCategories.map(([key, label]) => (
                  <Link
                    key={key}
                    href={`/products?category=${key}`}
                    className="block px-4 py-2 text-sm hover:bg-cream hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </li>
            <li className="group relative">
              <span className="block py-3 text-foreground hover:text-primary font-medium transition-colors cursor-pointer">
                Women
              </span>
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-b-lg py-2 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                {womenCategories.map(([key, label]) => (
                  <Link
                    key={key}
                    href={`/products?category=${key}`}
                    className="block px-4 py-2 text-sm hover:bg-cream hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </li>
            <li className="group relative">
              <span className="block py-3 text-foreground hover:text-primary font-medium transition-colors cursor-pointer">
                Kids & More
              </span>
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-b-lg py-2 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                {otherCategories.map(([key, label]) => (
                  <Link
                    key={key}
                    href={`/products?category=${key}`}
                    className="block px-4 py-2 text-sm hover:bg-cream hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </li>
            <li>
              <Link
                href="/track-order"
                className="flex items-center gap-1.5 py-3 text-foreground hover:text-primary font-medium transition-colors"
              >
                <Package size={16} />
                Track Order
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-border shadow-lg z-50">
          <div className="p-4">
            <div className="relative mb-4">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                size={18}
              />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-sm"
              />
            </div>
            <Link
              href="/products"
              className="block py-2 font-medium hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              All Products
            </Link>
            <p className="text-xs text-muted mt-3 mb-1 uppercase tracking-wide">
              Men
            </p>
            {menCategories.map(([key, label]) => (
              <Link
                key={key}
                href={`/products?category=${key}`}
                className="block py-1.5 text-sm hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <p className="text-xs text-muted mt-3 mb-1 uppercase tracking-wide">
              Women
            </p>
            {womenCategories.map(([key, label]) => (
              <Link
                key={key}
                href={`/products?category=${key}`}
                className="block py-1.5 text-sm hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <p className="text-xs text-muted mt-3 mb-1 uppercase tracking-wide">
              Kids & More
            </p>
            {otherCategories.map(([key, label]) => (
              <Link
                key={key}
                href={`/products?category=${key}`}
                className="block py-1.5 text-sm hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <div className="border-t border-border mt-3 pt-3">
              <Link
                href="/track-order"
                className="flex items-center gap-2 py-2 font-medium hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Package size={18} />
                Track Order
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
