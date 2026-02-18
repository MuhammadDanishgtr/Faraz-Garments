from pydantic import BaseModel, Field
from app.api.v1.checkout.models import PaymentMethod, OrderStatus, PaymentStatus


class ShippingAddressRequest(BaseModel):
    full_name: str = Field(min_length=2)
    phone: str = Field(pattern=r"^03\d{9}$")
    address_line1: str = Field(min_length=5)
    address_line2: str = ""
    city: str
    province: str
    postal_code: str = ""


class CreateOrderRequest(BaseModel):
    session_id: str
    shipping_address: ShippingAddressRequest
    payment_method: PaymentMethod
    notes: str = ""


class PaymentCallbackRequest(BaseModel):
    order_number: str
    transaction_id: str
    status: str


class OrderItemResponse(BaseModel):
    product_id: str
    name: str
    price: int
    quantity: int
    size: str | None
    color: str | None
    image_url: str


class PaymentInfoResponse(BaseModel):
    method: PaymentMethod
    status: PaymentStatus
    transaction_id: str
    amount: int


class ShippingAddressResponse(BaseModel):
    full_name: str
    phone: str
    address_line1: str
    address_line2: str
    city: str
    province: str
    postal_code: str


class OrderResponse(BaseModel):
    order_number: str
    items: list[OrderItemResponse]
    shipping_address: ShippingAddressResponse
    payment: PaymentInfoResponse
    subtotal: int
    shipping_cost: int
    total: int
    status: OrderStatus
    tracking_number: str
    created_at: str


class BankDetailsResponse(BaseModel):
    bank_name: str
    account_title: str
    account_number: str
    iban: str
    order_number: str
    amount: int
    instructions: str
