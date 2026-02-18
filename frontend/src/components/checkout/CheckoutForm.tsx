"use client";

import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useCheckoutStore } from "@/store/checkoutStore";
import { createOrder } from "@/lib/api";
import { getSessionId } from "@/lib/utils";
import ShippingForm from "./ShippingForm";
import PaymentSelector from "./PaymentSelector";
import OrderSummary from "./OrderSummary";
import type { Order } from "@/types";

export default function CheckoutForm() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const {
    step,
    setStep,
    shippingAddress,
    paymentMethod,
    notes,
    setOrder,
    setBankDetails,
    setLoading,
    setError,
    loading,
  } = useCheckoutStore();

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await createOrder({
        session_id: getSessionId(),
        shipping_address: shippingAddress,
        payment_method: paymentMethod,
        notes,
      });

      // Bank transfer returns { order, bank_details }
      if ("bank_details" in result && result.bank_details) {
        setOrder(result.order as Order);
        setBankDetails(result.bank_details as never);
      } else {
        setOrder(result as Order);
      }

      clearCart();
      router.push("/checkout/success");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && step < 3) {
    return (
      <div className="text-center py-12">
        <p className="text-muted text-lg">Your cart is empty</p>
        <p className="text-muted text-sm mt-1">
          Add some items before checking out
        </p>
      </div>
    );
  }

  // Progress steps
  const steps = ["Shipping", "Payment", "Review"];

  return (
    <div>
      {/* Progress */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step > i + 1
                  ? "bg-primary text-white"
                  : step === i + 1
                    ? "bg-primary text-white"
                    : "bg-cream text-muted"
              }`}
            >
              {step > i + 1 ? "\u2713" : i + 1}
            </div>
            <span
              className={`text-sm hidden sm:block ${
                step >= i + 1 ? "text-foreground font-medium" : "text-muted"
              }`}
            >
              {label}
            </span>
            {i < steps.length - 1 && (
              <div
                className={`w-8 sm:w-16 h-0.5 ${
                  step > i + 1 ? "bg-primary" : "bg-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {step === 1 && <ShippingForm onNext={() => setStep(2)} />}
      {step === 2 && (
        <PaymentSelector
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}
      {step === 3 && (
        <OrderSummary
          onSubmit={handleSubmit}
          onBack={() => setStep(2)}
        />
      )}
    </div>
  );
}
