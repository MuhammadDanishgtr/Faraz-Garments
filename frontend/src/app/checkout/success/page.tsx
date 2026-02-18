"use client";

import Link from "next/link";
import { CheckCircle, Copy, ArrowRight } from "lucide-react";
import { useCheckoutStore } from "@/store/checkoutStore";
import { formatPKR } from "@/lib/utils";
import { PAYMENT_METHOD_LABELS, ORDER_STATUS_LABELS } from "@/lib/constants";
import { useState } from "react";

export default function CheckoutSuccessPage() {
  const { order, bankDetails, reset } = useCheckoutStore();
  const [copied, setCopied] = useState(false);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-2">No Order Found</h1>
        <p className="text-muted mb-4">
          It looks like you haven&apos;t placed an order yet.
        </p>
        <Link href="/products" className="text-primary hover:underline">
          Browse products
        </Link>
      </div>
    );
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <CheckCircle className="mx-auto text-primary mb-4" size={64} />
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Order Placed Successfully!
        </h1>
        <p className="text-muted">
          Thank you for shopping with Faraz Garments
        </p>
      </div>

      {/* Order details */}
      <div className="border border-border rounded-lg p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-sm text-muted">Order Number</p>
            <p className="font-bold text-lg text-primary">
              {order.order_number}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted">Status</p>
            <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-sm rounded font-medium">
              {ORDER_STATUS_LABELS[order.status]}
            </span>
          </div>
        </div>

        <div className="border-t border-border pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted">Payment</span>
            <span>{PAYMENT_METHOD_LABELS[order.payment.method]}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Subtotal</span>
            <span>{formatPKR(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Shipping</span>
            <span>{formatPKR(order.shipping_cost)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t border-border pt-2 mt-2">
            <span>Total</span>
            <span className="text-primary">{formatPKR(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Bank transfer details */}
      {bankDetails && (
        <div className="border border-gold bg-gold/5 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-lg mb-3">Bank Transfer Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Bank</span>
              <span className="font-medium">{bankDetails.bank_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Account Title</span>
              <span className="font-medium">{bankDetails.account_title}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted">Account Number</span>
              <div className="flex items-center gap-2">
                <span className="font-medium font-mono">
                  {bankDetails.account_number}
                </span>
                <button
                  onClick={() => copyToClipboard(bankDetails.account_number)}
                  className="text-primary hover:text-primary-dark"
                >
                  <Copy size={14} />
                </button>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted">IBAN</span>
              <div className="flex items-center gap-2">
                <span className="font-medium font-mono text-xs">
                  {bankDetails.iban}
                </span>
                <button
                  onClick={() => copyToClipboard(bankDetails.iban)}
                  className="text-primary hover:text-primary-dark"
                >
                  <Copy size={14} />
                </button>
              </div>
            </div>
            <div className="flex justify-between font-bold">
              <span>Amount</span>
              <span className="text-primary">
                {formatPKR(bankDetails.amount)}
              </span>
            </div>
          </div>
          <p className="text-sm text-muted mt-4 leading-relaxed">
            {bankDetails.instructions}
          </p>
          {copied && (
            <p className="text-xs text-primary mt-2">Copied to clipboard!</p>
          )}
        </div>
      )}

      {/* Shipping info */}
      <div className="border border-border rounded-lg p-6 mb-6">
        <h3 className="font-medium mb-2">Shipping To</h3>
        <p className="text-sm text-muted">
          {order.shipping_address.full_name}
          <br />
          {order.shipping_address.address_line1}
          <br />
          {order.shipping_address.city}, {order.shipping_address.province}
          <br />
          {order.shipping_address.phone}
        </p>
        {order.tracking_number && (
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-sm">
              <span className="text-muted">Tracking: </span>
              <Link
                href={`/orders/${order.order_number}`}
                className="text-primary font-medium hover:underline"
              >
                {order.tracking_number}
              </Link>
            </p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href={`/orders/${order.order_number}`}
          className="flex-1 text-center border border-primary text-primary py-3 rounded-lg font-medium hover:bg-primary/5 transition-colors"
        >
          Track Order
        </Link>
        <Link
          href="/products"
          onClick={() => reset()}
          className="flex-1 text-center bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          Continue Shopping <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
