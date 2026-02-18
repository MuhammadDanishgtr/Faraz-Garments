"use client";

import { Suspense } from "react";
import CheckoutForm from "@/components/checkout/CheckoutForm";

export default function CheckoutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">Checkout</h1>
      <Suspense fallback={<div className="animate-pulse bg-cream h-96 rounded-lg" />}>
        <CheckoutForm />
      </Suspense>
    </div>
  );
}
