from datetime import datetime
from app.api.v1.cart.models import Cart, CartItem
from app.api.v1.cart.schemas import AddToCartRequest, CartResponse
from app.core.exceptions import NotFoundException


async def get_or_create_cart(session_id: str) -> Cart:
    cart = await Cart.find_one(Cart.session_id == session_id)
    if not cart:
        cart = Cart(session_id=session_id)
        await cart.insert()
    return cart


async def get_cart(session_id: str) -> CartResponse:
    cart = await get_or_create_cart(session_id)
    return _to_response(cart)


async def add_item(session_id: str, req: AddToCartRequest) -> CartResponse:
    cart = await get_or_create_cart(session_id)

    # Check if item already exists (same product + size + color)
    for item in cart.items:
        if (
            item.product_id == req.product_id
            and item.size == req.size
            and item.color == req.color
        ):
            item.quantity += req.quantity
            cart.updated_at = datetime.utcnow()
            await cart.save()
            return _to_response(cart)

    cart.items.append(CartItem(**req.model_dump()))
    cart.updated_at = datetime.utcnow()
    await cart.save()
    return _to_response(cart)


async def update_item(
    session_id: str, product_id: str, quantity: int, size: str | None = None, color: str | None = None
) -> CartResponse:
    cart = await get_or_create_cart(session_id)

    for i, item in enumerate(cart.items):
        if (
            item.product_id == product_id
            and item.size == size
            and item.color == color
        ):
            if quantity == 0:
                cart.items.pop(i)
            else:
                item.quantity = quantity
            cart.updated_at = datetime.utcnow()
            await cart.save()
            return _to_response(cart)

    raise NotFoundException("Cart item not found")


async def remove_item(session_id: str, product_id: str, size: str | None = None, color: str | None = None) -> CartResponse:
    return await update_item(session_id, product_id, 0, size, color)


async def clear_cart(session_id: str) -> CartResponse:
    cart = await get_or_create_cart(session_id)
    cart.items = []
    cart.updated_at = datetime.utcnow()
    await cart.save()
    return _to_response(cart)


def _to_response(cart: Cart) -> CartResponse:
    return CartResponse(
        session_id=cart.session_id,
        items=[item.model_dump() for item in cart.items],
        total=cart.total,
        item_count=cart.item_count,
    )
