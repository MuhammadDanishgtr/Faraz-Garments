import axios from "axios";
import type {
  Product,
  CreateProductRequest,
  UpdateProductRequest,
  OrderListResponse,
  AdminLoginResponse,
  Order,
} from "@/types";

const adminApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1",
  timeout: 15000,
});

adminApi.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("admin_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export async function adminLogin(password: string): Promise<AdminLoginResponse> {
  const { data } = await adminApi.post("/admin/login", { password });
  return data;
}

export async function adminCreateProduct(req: CreateProductRequest): Promise<Product> {
  const { data } = await adminApi.post("/admin/products", req);
  return data;
}

export async function adminUpdateProduct(
  id: string,
  req: UpdateProductRequest
): Promise<Product> {
  const { data } = await adminApi.put(`/admin/products/${id}`, req);
  return data;
}

export async function adminDeleteProduct(id: string): Promise<void> {
  await adminApi.delete(`/admin/products/${id}`);
}

export async function adminGetOrders(params?: {
  status?: string;
  page?: number;
  page_size?: number;
}): Promise<OrderListResponse> {
  const { data } = await adminApi.get("/admin/orders", { params });
  return data;
}

export async function adminUpdateOrderStatus(
  orderNumber: string,
  status: string
): Promise<Order> {
  const { data } = await adminApi.patch(`/admin/orders/${orderNumber}/status`, {
    status,
  });
  return data;
}
