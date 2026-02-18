export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in paisa
  compare_at_price: number | null;
  category: ProductCategory;
  images: string[];
  sizes: string[];
  colors: string[];
  fabric: string;
  in_stock: boolean;
  stock_quantity: number;
  featured: boolean;
  tags: string[];
}

export type ProductCategory =
  | "men_shalwar_kameez"
  | "men_kurta"
  | "men_waistcoat"
  | "women_unstitched"
  | "women_ready_to_wear"
  | "women_luxury"
  | "kids_boys"
  | "kids_girls"
  | "accessories";

export interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  page_size: number;
}

export interface CartItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  size: string | null;
  color: string | null;
  image_url: string;
}

export interface Cart {
  session_id: string;
  items: CartItem[];
  total: number;
  item_count: number;
}

export interface ShippingAddress {
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2: string;
  city: string;
  province: string;
  postal_code: string;
}

export type PaymentMethod = "jazzcash" | "easypaisa" | "bank_transfer" | "cod";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface PaymentInfo {
  method: PaymentMethod;
  status: string;
  transaction_id: string;
  amount: number;
}

export interface Order {
  order_number: string;
  items: CartItem[];
  shipping_address: ShippingAddress;
  payment: PaymentInfo;
  subtotal: number;
  shipping_cost: number;
  total: number;
  status: OrderStatus;
  tracking_number: string;
  created_at: string;
}

export interface BankDetails {
  bank_name: string;
  account_title: string;
  account_number: string;
  iban: string;
  order_number: string;
  amount: number;
  instructions: string;
}

export interface TrackingEvent {
  status: string;
  location: string;
  timestamp: string;
  description: string;
}

export interface Shipment {
  order_number: string;
  tracking_number: string;
  provider: string;
  status: string;
  estimated_delivery: string;
  receiver_name: string;
  receiver_city: string;
  events: TrackingEvent[];
  created_at: string;
}

// Admin types
export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  compare_at_price?: number | null;
  category: ProductCategory;
  images: string[];
  sizes: string[];
  colors: string[];
  fabric: string;
  in_stock: boolean;
  stock_quantity: number;
  featured: boolean;
  tags: string[];
}

export interface UpdateProductRequest {
  name?: string;
  description?: string;
  price?: number;
  compare_at_price?: number | null;
  category?: ProductCategory;
  images?: string[];
  sizes?: string[];
  colors?: string[];
  fabric?: string;
  in_stock?: boolean;
  stock_quantity?: number;
  featured?: boolean;
  tags?: string[];
}

export interface OrderListResponse {
  orders: Order[];
  total: number;
  page: number;
  page_size: number;
}

export interface AdminLoginResponse {
  token: string;
}
