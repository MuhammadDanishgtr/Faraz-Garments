"use client";

import { CreditCard, Smartphone, Building2, Banknote } from "lucide-react";
import { useCheckoutStore } from "@/store/checkoutStore";
import type { PaymentMethod } from "@/types";

const METHODS: {
  id: PaymentMethod;
  label: string;
  description: string;
  icon: React.ElementType;
}[] = [
  {
    id: "cod",
    label: "Cash on Delivery",
    description: "Pay when you receive your order",
    icon: Banknote,
  },
  {
    id: "jazzcash",
    label: "JazzCash",
    description: "Pay via JazzCash mobile wallet",
    icon: Smartphone,
  },
  {
    id: "easypaisa",
    label: "EasyPaisa",
    description: "Pay via EasyPaisa mobile wallet",
    icon: CreditCard,
  },
  {
    id: "bank_transfer",
    label: "Bank Transfer",
    description: "Transfer to our Meezan Bank account",
    icon: Building2,
  },
];

export default function PaymentSelector({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { paymentMethod, setPaymentMethod, notes, setNotes } =
    useCheckoutStore();

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-foreground">Payment Method</h2>
      <p className="text-sm text-muted">Choose your preferred payment option</p>

      <div className="space-y-3">
        {METHODS.map(({ id, label, description, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setPaymentMethod(id)}
            className={`w-full flex items-center gap-4 p-4 border rounded-lg text-left transition-colors ${
              paymentMethod === id
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                paymentMethod === id ? "bg-primary text-white" : "bg-cream text-muted"
              }`}
            >
              <Icon size={20} />
            </div>
            <div>
              <p className="font-medium text-sm">{label}</p>
              <p className="text-xs text-muted">{description}</p>
            </div>
            <div className="ml-auto">
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === id
                    ? "border-primary"
                    : "border-border"
                }`}
              >
                {paymentMethod === id && (
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Order Notes (optional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
          placeholder="Any special instructions..."
          rows={3}
        />
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={onBack}
          className="flex-1 border border-border text-foreground py-3 rounded-lg font-medium hover:bg-cream transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="flex-1 bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-medium transition-colors"
        >
          Review Order
        </button>
      </div>
    </div>
  );
}
