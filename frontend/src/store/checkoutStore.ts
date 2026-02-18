import { create } from "zustand";
import type { ShippingAddress, PaymentMethod, Order, BankDetails } from "@/types";

interface CheckoutState {
  step: number;
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  notes: string;
  order: Order | null;
  bankDetails: BankDetails | null;
  loading: boolean;
  error: string;

  setStep: (step: number) => void;
  setShippingAddress: (address: Partial<ShippingAddress>) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  setNotes: (notes: string) => void;
  setOrder: (order: Order) => void;
  setBankDetails: (details: BankDetails | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string) => void;
  reset: () => void;
}

const initialAddress: ShippingAddress = {
  full_name: "",
  phone: "",
  address_line1: "",
  address_line2: "",
  city: "",
  province: "",
  postal_code: "",
};

export const useCheckoutStore = create<CheckoutState>((set) => ({
  step: 1,
  shippingAddress: initialAddress,
  paymentMethod: "cod",
  notes: "",
  order: null,
  bankDetails: null,
  loading: false,
  error: "",

  setStep: (step) => set({ step }),
  setShippingAddress: (address) =>
    set((s) => ({
      shippingAddress: { ...s.shippingAddress, ...address },
    })),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  setNotes: (notes) => set({ notes }),
  setOrder: (order) => set({ order }),
  setBankDetails: (bankDetails) => set({ bankDetails }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  reset: () =>
    set({
      step: 1,
      shippingAddress: initialAddress,
      paymentMethod: "cod",
      notes: "",
      order: null,
      bankDetails: null,
      loading: false,
      error: "",
    }),
}));
