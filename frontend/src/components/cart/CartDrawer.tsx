"use client";

import { X, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import CartItemComponent from "./CartItem";
import { formatPKR } from "@/lib/utils";

export default function CartDrawer() {
  const { isOpen, closeDrawer, items, total, itemCount, clearCart } =
    useCartStore();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={closeDrawer}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-primary" size={20} />
            <h2 className="font-bold text-lg">
              Cart ({itemCount})
            </h2>
          </div>
          <button
            onClick={closeDrawer}
            className="p-1 hover:bg-cream rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="text-muted mb-3" size={48} />
              <p className="text-muted font-medium">Your cart is empty</p>
              <p className="text-muted text-sm mt-1">
                Add some items to get started
              </p>
              <button
                onClick={closeDrawer}
                className="mt-4 text-primary font-medium text-sm hover:underline"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item, i) => (
              <CartItemComponent key={`${item.product_id}-${item.size}-${item.color}-${i}`} item={item} />
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted text-sm">Subtotal</span>
              <span className="font-bold text-lg">{formatPKR(total)}</span>
            </div>
            <p className="text-xs text-muted">
              Shipping calculated at checkout
            </p>
            <Link
              href="/checkout"
              onClick={closeDrawer}
              className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-3 rounded-lg font-medium transition-colors"
            >
              Proceed to Checkout
            </Link>
            <button
              onClick={clearCart}
              className="w-full text-muted hover:text-red-500 text-sm text-center py-1 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
