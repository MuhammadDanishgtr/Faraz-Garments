from datetime import datetime
from enum import Enum
from beanie import Document
from pydantic import BaseModel, Field


class OrderStatus(str, Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    PROCESSING = "processing"
    SHIPPED = "shipped"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"


class PaymentMethod(str, Enum):
    JAZZCASH = "jazzcash"
    EASYPAISA = "easypaisa"
    BANK_TRANSFER = "bank_transfer"
    COD = "cod"


class PaymentStatus(str, Enum):
    PENDING = "pending"
    COMPLETED = "completed"
    FAILED = "failed"
    REFUNDED = "refunded"


class ShippingAddress(BaseModel):
    full_name: str
    phone: str
    address_line1: str
    address_line2: str = ""
    city: str
    province: str
    postal_code: str = ""


class OrderItem(BaseModel):
    product_id: str
    name: str
    price: int
    quantity: int
    size: str | None = None
    color: str | None = None
    image_url: str = ""


class PaymentInfo(BaseModel):
    method: PaymentMethod
    status: PaymentStatus = PaymentStatus.PENDING
    transaction_id: str = ""
    amount: int = 0
    paid_at: datetime | None = None


class Order(Document):
    order_number: str
    session_id: str
    items: list[OrderItem]
    shipping_address: ShippingAddress
    payment: PaymentInfo
    subtotal: int  # paisa
    shipping_cost: int = 0
    total: int  # paisa
    status: OrderStatus = OrderStatus.PENDING
    tracking_number: str = ""
    notes: str = ""
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "orders"
        indexes = ["order_number", "session_id"]
