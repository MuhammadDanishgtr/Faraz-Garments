from app.api.v1.admin.schemas import (
    AdminLoginResponse,
    CreateProductRequest,
    UpdateProductRequest,
    UpdateOrderStatusRequest,
)
from app.api.v1.products.models import Product
from app.api.v1.products.schemas import ProductResponse, ProductListResponse
from app.api.v1.products.service import _to_response as product_to_response
from app.api.v1.checkout.models import Order, OrderStatus
from app.api.v1.checkout.schemas import OrderResponse
from app.api.v1.checkout.service import _to_response as order_to_response
from app.core.auth import create_admin_token
from app.core.config import get_settings
from app.core.exceptions import BadRequestException, NotFoundException, UnauthorizedException


async def admin_login(password: str) -> AdminLoginResponse:
    settings = get_settings()
    if password != settings.ADMIN_PASSWORD:
        raise UnauthorizedException("Invalid password")
    token = create_admin_token()
    return AdminLoginResponse(token=token)


async def create_product(req: CreateProductRequest) -> ProductResponse:
    product = Product(**req.model_dump())
    await product.insert()
    return product_to_response(product)


async def update_product(product_id: str, req: UpdateProductRequest) -> ProductResponse:
    product = await Product.get(product_id)
    if not product:
        raise NotFoundException("Product not found")
    updates = req.model_dump(exclude_none=True)
    for key, value in updates.items():
        setattr(product, key, value)
    await product.save()
    return product_to_response(product)


async def delete_product(product_id: str) -> dict:
    product = await Product.get(product_id)
    if not product:
        raise NotFoundException("Product not found")
    await product.delete()
    return {"message": "Product deleted"}


async def get_all_orders(
    status: str | None = None,
    page: int = 1,
    page_size: int = 20,
) -> dict:
    query = {}
    if status:
        try:
            OrderStatus(status)
        except ValueError:
            raise BadRequestException(f"Invalid status: {status}")
        query["status"] = status

    total = await Order.find(query).count()
    orders = (
        await Order.find(query)
        .sort("-created_at")
        .skip((page - 1) * page_size)
        .limit(page_size)
        .to_list()
    )

    return {
        "orders": [order_to_response(o) for o in orders],
        "total": total,
        "page": page,
        "page_size": page_size,
    }


async def update_order_status(order_number: str, req: UpdateOrderStatusRequest) -> OrderResponse:
    try:
        new_status = OrderStatus(req.status)
    except ValueError:
        raise BadRequestException(f"Invalid status: {req.status}")

    order = await Order.find_one(Order.order_number == order_number)
    if not order:
        raise NotFoundException("Order not found")

    order.status = new_status
    await order.save()
    return order_to_response(order)
