import uuid
from datetime import datetime

from app.api.v1.cart.service import get_or_create_cart, clear_cart
from app.api.v1.checkout.models import (
    Order,
    OrderItem,
    OrderStatus,
    PaymentInfo,
    PaymentMethod,
    PaymentStatus,
    ShippingAddress,
)
from app.api.v1.checkout.schemas import CreateOrderRequest, OrderResponse
from app.api.v1.checkout.payment import jazzcash, easypaisa, bank_transfer
from app.core.events import publish
from app.core.exceptions import BadRequestException, NotFoundException


SHIPPING_COST = 20000  # Rs. 200 in paisa


def _generate_order_number() -> str:
    return f"FG-{uuid.uuid4().hex[:8].upper()}"


async def create_order(req: CreateOrderRequest) -> OrderResponse | dict:
    cart = await get_or_create_cart(req.session_id)

    if not cart.items:
        raise BadRequestException("Cart is empty")

    order_number = _generate_order_number()
    subtotal = cart.total
    total = subtotal + SHIPPING_COST

    order = Order(
        order_number=order_number,
        session_id=req.session_id,
        items=[OrderItem(**item.model_dump()) for item in cart.items],
        shipping_address=ShippingAddress(**req.shipping_address.model_dump()),
        payment=PaymentInfo(method=req.payment_method, amount=total),
        subtotal=subtotal,
        shipping_cost=SHIPPING_COST,
        total=total,
        notes=req.notes,
    )

    # Process payment based on method
    if req.payment_method == PaymentMethod.JAZZCASH:
        result = await jazzcash.initiate_payment(
            order_number, total, req.shipping_address.phone
        )
        order.payment.transaction_id = result["transaction_id"]
        order.payment.status = PaymentStatus.COMPLETED
        order.payment.paid_at = datetime.utcnow()
        order.status = OrderStatus.CONFIRMED

    elif req.payment_method == PaymentMethod.EASYPAISA:
        result = await easypaisa.initiate_payment(
            order_number, total, req.shipping_address.phone
        )
        order.payment.transaction_id = result["transaction_id"]
        order.payment.status = PaymentStatus.COMPLETED
        order.payment.paid_at = datetime.utcnow()
        order.status = OrderStatus.CONFIRMED

    elif req.payment_method == PaymentMethod.BANK_TRANSFER:
        await order.insert()
        await clear_cart(req.session_id)
        bank_details = bank_transfer.get_bank_details(order_number, total)
        return {
            "order": _to_response(order),
            "bank_details": bank_details,
        }

    elif req.payment_method == PaymentMethod.COD:
        order.status = OrderStatus.CONFIRMED

    await order.insert()
    await clear_cart(req.session_id)

    # Publish event for shipment creation
    await publish("order.confirmed", {
        "order_number": order.order_number,
        "shipping_address": order.shipping_address.model_dump(),
        "items": [item.model_dump() for item in order.items],
        "total": order.total,
    })

    return _to_response(order)


async def get_order(order_number: str) -> OrderResponse:
    order = await Order.find_one(Order.order_number == order_number)
    if not order:
        raise NotFoundException("Order not found")
    return _to_response(order)


async def get_orders_by_session(session_id: str) -> list[OrderResponse]:
    orders = await Order.find(Order.session_id == session_id).sort("-created_at").to_list()
    return [_to_response(o) for o in orders]


async def update_order_status(order_number: str, status: OrderStatus) -> OrderResponse:
    order = await Order.find_one(Order.order_number == order_number)
    if not order:
        raise NotFoundException("Order not found")

    order.status = status
    order.updated_at = datetime.utcnow()
    await order.save()
    return _to_response(order)


def _to_response(order: Order) -> OrderResponse:
    return OrderResponse(
        order_number=order.order_number,
        items=[item.model_dump() for item in order.items],
        shipping_address=order.shipping_address.model_dump(),
        payment=order.payment.model_dump(),
        subtotal=order.subtotal,
        shipping_cost=order.shipping_cost,
        total=order.total,
        status=order.status,
        tracking_number=order.tracking_number,
        created_at=order.created_at.isoformat(),
    )
