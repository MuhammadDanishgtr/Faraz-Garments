"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Package } from "lucide-react";

export default function TrackOrderPage() {
  const router = useRouter();
  const [orderNumber, setOrderNumber] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = orderNumber.trim();
    if (trimmed) {
      router.push(`/orders/${trimmed}`);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4">
          <Package size={32} className="text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Track Your Order</h1>
        <p className="text-sm text-muted mt-2">
          Enter your order number to check the status of your order
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Order Number
          </label>
          <input
            type="text"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
            placeholder="FG-XXXXXXXX"
          />
        </div>
        <button
          type="submit"
          disabled={!orderNumber.trim()}
          className="w-full bg-primary hover:bg-primary-dark disabled:bg-muted text-white py-3 rounded-lg font-medium transition-colors"
        >
          Track Order
        </button>
      </form>
    </div>
  );
}
