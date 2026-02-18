"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Package, MapPin, ArrowLeft, CheckCircle, Circle } from "lucide-react";
import { getOrder, getShipment } from "@/lib/api";
import { formatPKR } from "@/lib/utils";
import { ORDER_STATUS_LABELS, PAYMENT_METHOD_LABELS } from "@/lib/constants";
import type { Order, Shipment } from "@/types";

export default function OrderTrackingPage() {
  const params = useParams();
  const orderNumber = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getOrder(orderNumber).catch(() => null),
      getShipment(orderNumber).catch(() => null),
    ])
      .then(([o, s]) => {
        setOrder(o);
        setShipment(s);
      })
      .finally(() => setLoading(false));
  }, [orderNumber]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="animate-pulse bg-cream h-24 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-2">Order Not Found</h1>
        <p className="text-muted mb-4">
          We couldn&apos;t find order {orderNumber}
        </p>
        <Link href="/products" className="text-primary hover:underline">
          Browse products
        </Link>
      </div>
    );
  }

  const statusSteps = [
    "pending",
    "confirmed",
    "processing",
    "shipped",
    "delivered",
  ];
  const currentStepIndex = statusSteps.indexOf(order.status);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <Link
        href="/products"
        className="flex items-center gap-1 text-sm text-muted hover:text-primary mb-6"
      >
        <ArrowLeft size={14} />
        Back to Shopping
      </Link>

      <h1 className="text-2xl font-bold mb-2">Order {order.order_number}</h1>
      <p className="text-sm text-muted mb-6">
        Placed on {new Date(order.created_at).toLocaleDateString("en-PK", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>

      {/* Status timeline */}
      <div className="border border-border rounded-lg p-6 mb-6">
        <h3 className="font-medium mb-4">Order Status</h3>
        <div className="space-y-4">
          {statusSteps.map((step, i) => {
            const isComplete = i <= currentStepIndex;
            const isCurrent = i === currentStepIndex;
            return (
              <div key={step} className="flex items-center gap-3">
                {isComplete ? (
                  <CheckCircle
                    size={20}
                    className={isCurrent ? "text-primary" : "text-primary/50"}
                  />
                ) : (
                  <Circle size={20} className="text-border" />
                )}
                <span
                  className={`text-sm ${
                    isCurrent
                      ? "font-bold text-primary"
                      : isComplete
                        ? "text-foreground"
                        : "text-muted"
                  }`}
                >
                  {ORDER_STATUS_LABELS[step]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Shipment tracking */}
      {shipment && (
        <div className="border border-border rounded-lg p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Package className="text-primary" size={20} />
            <h3 className="font-medium">Shipment Tracking</h3>
          </div>
          <div className="flex justify-between text-sm mb-4">
            <div>
              <span className="text-muted">Tracking #: </span>
              <span className="font-mono font-medium">
                {shipment.tracking_number}
              </span>
            </div>
            <div>
              <span className="text-muted">Provider: </span>
              <span className="uppercase font-medium">
                {shipment.provider}
              </span>
            </div>
          </div>
          {shipment.estimated_delivery && (
            <p className="text-sm mb-4">
              <span className="text-muted">Estimated Delivery: </span>
              <span className="font-medium">
                {new Date(shipment.estimated_delivery).toLocaleDateString(
                  "en-PK",
                  { year: "numeric", month: "long", day: "numeric" }
                )}
              </span>
            </p>
          )}

          {/* Tracking events */}
          {shipment.events.length > 0 && (
            <div className="border-t border-border pt-4 mt-4 space-y-3">
              {shipment.events.map((event, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <MapPin
                      size={16}
                      className={
                        i === 0 ? "text-primary" : "text-muted"
                      }
                    />
                    {i < shipment.events.length - 1 && (
                      <div className="w-px h-full bg-border mt-1" />
                    )}
                  </div>
                  <div className="pb-3">
                    <p
                      className={`text-sm font-medium ${
                        i === 0 ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {event.description}
                    </p>
                    <p className="text-xs text-muted">
                      {event.location} &middot;{" "}
                      {new Date(event.timestamp).toLocaleString("en-PK")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Order items */}
      <div className="border border-border rounded-lg p-6 mb-6">
        <h3 className="font-medium mb-3">Order Items</h3>
        {order.items.map((item, i) => (
          <div
            key={`${item.product_id}-${i}`}
            className="flex justify-between text-sm py-2 border-b border-border last:border-0"
          >
            <div>
              <span>{item.name}</span>
              {item.size && (
                <span className="text-muted text-xs ml-1">({item.size})</span>
              )}
              <span className="text-muted text-xs ml-1">
                x{item.quantity}
              </span>
            </div>
            <span className="font-medium">
              {formatPKR(item.price * item.quantity)}
            </span>
          </div>
        ))}
        <div className="border-t border-border pt-2 mt-2 space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted">Subtotal</span>
            <span>{formatPKR(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Shipping</span>
            <span>{formatPKR(order.shipping_cost)}</span>
          </div>
          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span className="text-primary">{formatPKR(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Payment info */}
      <div className="border border-border rounded-lg p-6">
        <h3 className="font-medium mb-2">Payment</h3>
        <p className="text-sm text-muted">
          {PAYMENT_METHOD_LABELS[order.payment.method]}
          {order.payment.transaction_id && (
            <>
              <br />
              Transaction: {order.payment.transaction_id}
            </>
          )}
        </p>
      </div>
    </div>
  );
}
