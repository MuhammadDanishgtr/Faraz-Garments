import { create } from "zustand";
import type { CartItem } from "@/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  itemCount: number;
  total: number;

  toggleDrawer: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, quantity: number, size?: string | null, color?: string | null) => void;
  removeItem: (productId: string, size?: string | null, color?: string | null) => void;
  clearCart: () => void;
  setCart: (items: CartItem[]) => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isOpen: false,
  itemCount: 0,
  total: 0,

  toggleDrawer: () => set((s) => ({ isOpen: !s.isOpen })),
  openDrawer: () => set({ isOpen: true }),
  closeDrawer: () => set({ isOpen: false }),

  addItem: (item) => {
    const { items } = get();
    const existing = items.find(
      (i) =>
        i.product_id === item.product_id &&
        i.size === item.size &&
        i.color === item.color
    );

    let newItems: CartItem[];
    if (existing) {
      newItems = items.map((i) =>
        i.product_id === item.product_id &&
        i.size === item.size &&
        i.color === item.color
          ? { ...i, quantity: i.quantity + item.quantity }
          : i
      );
    } else {
      newItems = [...items, item];
    }

    set({
      items: newItems,
      itemCount: newItems.reduce((sum, i) => sum + i.quantity, 0),
      total: newItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
    });
  },

  updateQuantity: (productId, quantity, size, color) => {
    const { items } = get();
    const newItems =
      quantity === 0
        ? items.filter(
            (i) =>
              !(
                i.product_id === productId &&
                i.size === size &&
                i.color === color
              )
          )
        : items.map((i) =>
            i.product_id === productId &&
            i.size === size &&
            i.color === color
              ? { ...i, quantity }
              : i
          );

    set({
      items: newItems,
      itemCount: newItems.reduce((sum, i) => sum + i.quantity, 0),
      total: newItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
    });
  },

  removeItem: (productId, size, color) => {
    get().updateQuantity(productId, 0, size, color);
  },

  clearCart: () => set({ items: [], itemCount: 0, total: 0 }),

  setCart: (items) =>
    set({
      items,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
      total: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
}));
