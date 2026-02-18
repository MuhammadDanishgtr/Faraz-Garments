import { useCheckoutStore } from "@/store/checkoutStore";
import { useCartStore } from "@/store/cartStore";

export function useCheckout() {
  const checkout = useCheckoutStore();
  const cart = useCartStore();

  const canProceedToPayment =
    checkout.shippingAddress.full_name.length >= 2 &&
    /^03\d{9}$/.test(checkout.shippingAddress.phone) &&
    checkout.shippingAddress.address_line1.length >= 5 &&
    checkout.shippingAddress.city !== "" &&
    checkout.shippingAddress.province !== "";

  const canPlaceOrder = canProceedToPayment && cart.items.length > 0;

  return {
    ...checkout,
    cartItems: cart.items,
    cartTotal: cart.total,
    cartItemCount: cart.itemCount,
    canProceedToPayment,
    canPlaceOrder,
  };
}
