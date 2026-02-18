import axios from "axios";
import { getSessionId } from "./utils";
import type {
  Cart,
  Order,
  Product,
  ProductListResponse,
  Shipment,
  ProductCategory,
} from "@/types";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1",
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const sessionId = getSessionId();
  if (sessionId) {
    config.headers["X-Session-Id"] = sessionId;
  }
  return config;
});

// Products
export async function getProducts(params?: {
  category?: ProductCategory;
  featured?: boolean;
  search?: string;
  page?: number;
  page_size?: number;
}): Promise<ProductListResponse> {
  const { data } = await api.get("/products", { params });
  return data;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const { data } = await api.get("/products/featured");
  return data;
}

export async function getProduct(id: string): Promise<Product> {
  const { data } = await api.get(`/products/${id}`);
  return data;
}

// Cart
export async function getCart(): Promise<Cart> {
  const { data } = await api.get("/cart");
  return data;
}

export async function addToCart(item: {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
  image_url?: string;
}): Promise<Cart> {
  const { data } = await api.post("/cart/items", item);
  return data;
}

export async function updateCartItem(
  productId: string,
  quantity: number,
  size?: string,
  color?: string
): Promise<Cart> {
  const { data } = await api.patch(`/cart/items/${productId}`, { quantity }, {
    params: { size, color },
  });
  return data;
}

export async function removeCartItem(
  productId: string,
  size?: string,
  color?: string
): Promise<Cart> {
  const { data } = await api.delete(`/cart/items/${productId}`, {
    params: { size, color },
  });
  return data;
}

export async function clearCart(): Promise<Cart> {
  const { data } = await api.delete("/cart");
  return data;
}

// Checkout
export async function createOrder(order: {
  session_id: string;
  shipping_address: {
    full_name: string;
    phone: string;
    address_line1: string;
    address_line2?: string;
    city: string;
    province: string;
    postal_code?: string;
  };
  payment_method: string;
  notes?: string;
}): Promise<{ order?: Order; bank_details?: Record<string, unknown> } | Order> {
  const { data } = await api.post("/checkout/orders", order);
  return data;
}

export async function getOrder(orderNumber: string): Promise<Order> {
  const { data } = await api.get(`/checkout/orders/${orderNumber}`);
  return data;
}

// Shipment
export async function getShipment(orderNumber: string): Promise<Shipment> {
  const { data } = await api.get(`/shipment/order/${orderNumber}`);
  return data;
}
