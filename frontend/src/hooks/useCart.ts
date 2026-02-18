import { useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import * as api from "@/lib/api";
import { getSessionId } from "@/lib/utils";

export function useCart() {
  const store = useCartStore();

  useEffect(() => {
    const sessionId = getSessionId();
    if (!sessionId) return;

    api
      .getCart()
      .then((cart) => {
        store.setCart(cart.items);
      })
      .catch(() => {
        // API not available, use local state
      });
    // Only run on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addItem = async (item: Parameters<typeof api.addToCart>[0]) => {
    store.addItem({
      product_id: item.product_id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      size: item.size || null,
      color: item.color || null,
      image_url: item.image_url || "",
    });

    try {
      const cart = await api.addToCart(item);
      store.setCart(cart.items);
    } catch {
      // Keep local state
    }
  };

  const updateQuantity = async (
    productId: string,
    quantity: number,
    size?: string | null,
    color?: string | null
  ) => {
    store.updateQuantity(productId, quantity, size, color);

    try {
      const cart = await api.updateCartItem(
        productId,
        quantity,
        size || undefined,
        color || undefined
      );
      store.setCart(cart.items);
    } catch {
      // Keep local state
    }
  };

  const removeItem = async (
    productId: string,
    size?: string | null,
    color?: string | null
  ) => {
    store.removeItem(productId, size, color);

    try {
      const cart = await api.removeCartItem(
        productId,
        size || undefined,
        color || undefined
      );
      store.setCart(cart.items);
    } catch {
      // Keep local state
    }
  };

  return {
    ...store,
    addItem,
    updateQuantity,
    removeItem,
  };
}
