from fastapi import APIRouter, Header
from app.api.v1.cart import service
from app.api.v1.cart.schemas import (
    AddToCartRequest,
    UpdateCartItemRequest,
    CartResponse,
)

router = APIRouter()


@router.get("", response_model=CartResponse)
async def get_cart(x_session_id: str = Header(...)):
    return await service.get_cart(x_session_id)


@router.post("/items", response_model=CartResponse)
async def add_to_cart(req: AddToCartRequest, x_session_id: str = Header(...)):
    return await service.add_item(x_session_id, req)


@router.patch("/items/{product_id}", response_model=CartResponse)
async def update_cart_item(
    product_id: str,
    req: UpdateCartItemRequest,
    x_session_id: str = Header(...),
    size: str | None = None,
    color: str | None = None,
):
    return await service.update_item(x_session_id, product_id, req.quantity, size, color)


@router.delete("/items/{product_id}", response_model=CartResponse)
async def remove_cart_item(
    product_id: str,
    x_session_id: str = Header(...),
    size: str | None = None,
    color: str | None = None,
):
    return await service.remove_item(x_session_id, product_id, size, color)


@router.delete("", response_model=CartResponse)
async def clear_cart(x_session_id: str = Header(...)):
    return await service.clear_cart(x_session_id)
