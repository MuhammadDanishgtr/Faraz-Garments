from fastapi import APIRouter, Depends, Query

from app.core.auth import require_admin
from app.api.v1.admin.schemas import (
    AdminLoginRequest,
    AdminLoginResponse,
    CreateProductRequest,
    UpdateProductRequest,
    UpdateOrderStatusRequest,
)
from app.api.v1.admin.service import (
    admin_login,
    create_product,
    update_product,
    delete_product,
    get_all_orders,
    update_order_status,
)
from app.api.v1.products.schemas import ProductResponse

router = APIRouter()


@router.post("/login", response_model=AdminLoginResponse)
async def login(req: AdminLoginRequest):
    return await admin_login(req.password)


@router.post("/products", response_model=ProductResponse, dependencies=[Depends(require_admin)])
async def create_product_route(req: CreateProductRequest):
    return await create_product(req)


@router.put("/products/{product_id}", response_model=ProductResponse, dependencies=[Depends(require_admin)])
async def update_product_route(product_id: str, req: UpdateProductRequest):
    return await update_product(product_id, req)


@router.delete("/products/{product_id}", dependencies=[Depends(require_admin)])
async def delete_product_route(product_id: str):
    return await delete_product(product_id)


@router.get("/orders", dependencies=[Depends(require_admin)])
async def get_orders_route(
    status: str | None = Query(None),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
):
    return await get_all_orders(status, page, page_size)


@router.patch("/orders/{order_number}/status", dependencies=[Depends(require_admin)])
async def update_order_status_route(order_number: str, req: UpdateOrderStatusRequest):
    return await update_order_status(order_number, req)
