"use client";

import { useCartStore } from "@/store/cartStore";
import { useCheckoutStore } from "@/store/checkoutStore";
import { formatPKR } from "@/lib/utils";
import { PAYMENT_METHOD_LABELS } from "@/lib/constants";

const SHIPPING_COST = 20000; // Rs. 200

export default function OrderSummary({
  onSubmit,
  onBack,
}: {
  onSubmit: () => void;
  onBack: () => void;
}) {
  const { items, total } = useCartStore();
  const { shippingAddress, paymentMethod, notes, loading, error } =
    useCheckoutStore();
  const grandTotal = total + SHIPPING_COST;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-foreground">Review Order</h2>

      {/* Items */}
      <div className="border border-border rounded-lg p-4">
        <h3 className="font-medium text-sm mb-3">
          Items ({items.length})
        </h3>
        {items.map((item, i) => (
          <div
            key={`${item.product_id}-${i}`}
            className="flex justify-between text-sm py-1.5 border-b border-border last:border-0"
          >
            <div>
              <span>{item.name}</span>
              {item.size && (
                <span className="text-muted text-xs ml-1">({item.size})</span>
              )}
              <span className="text-muted text-xs ml-1">x{item.quantity}</span>
            </div>
            <span className="font-medium">
              {formatPKR(item.price * item.quantity)}
            </span>
          </div>
        ))}
        <div className="flex justify-between text-sm pt-2 mt-2 border-t border-border">
          <span className="text-muted">Subtotal</span>
          <span className="font-medium">{formatPKR(total)}</span>
        </div>
        <div className="flex justify-between text-sm pt-1">
          <span className="text-muted">Shipping (TCS)</span>
          <span className="font-medium">{formatPKR(SHIPPING_COST)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg pt-2 mt-2 border-t border-border">
          <span>Total</span>
          <span className="text-primary">{formatPKR(grandTotal)}</span>
        </div>
      </div>

      {/* Shipping */}
      <div className="border border-border rounded-lg p-4">
        <h3 className="font-medium text-sm mb-2">Shipping Address</h3>
        <p className="text-sm text-muted">
          {shippingAddress.full_name}
          <br />
          {shippingAddress.phone}
          <br />
          {shippingAddress.address_line1}
          {shippingAddress.address_line2 &&
            `, ${shippingAddress.address_line2}`}
          <br />
          {shippingAddress.city}, {shippingAddress.province}
          {shippingAddress.postal_code && ` - ${shippingAddress.postal_code}`}
        </p>
      </div>

      {/* Payment */}
      <div className="border border-border rounded-lg p-4">
        <h3 className="font-medium text-sm mb-1">Payment Method</h3>
        <p className="text-sm text-muted">
          {PAYMENT_METHOD_LABELS[paymentMethod]}
        </p>
      </div>

      {/* Notes */}
      {notes && (
        <div className="border border-border rounded-lg p-4">
          <h3 className="font-medium text-sm mb-1">Notes</h3>
          <p className="text-sm text-muted">{notes}</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="flex gap-3 mt-4">
        <button
          onClick={onBack}
          disabled={loading}
          className="flex-1 border border-border text-foreground py-3 rounded-lg font-medium hover:bg-cream transition-colors disabled:opacity-50"
        >
          Back
        </button>
        <button
          onClick={onSubmit}
          disabled={loading}
          className="flex-1 bg-gold hover:bg-gold-light text-white py-3 rounded-lg font-bold transition-colors disabled:opacity-50"
        >
          {loading ? "Processing..." : `Place Order - ${formatPKR(grandTotal)}`}
        </button>
      </div>
    </div>
  );
}
