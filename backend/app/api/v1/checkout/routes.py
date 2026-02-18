from fastapi import APIRouter
from app.api.v1.checkout import service
from app.api.v1.checkout.schemas import CreateOrderRequest, OrderResponse

router = APIRouter()


@router.post("/orders")
async def create_order(req: CreateOrderRequest):
    return await service.create_order(req)


@router.get("/orders/{order_number}", response_model=OrderResponse)
async def get_order(order_number: str):
    return await service.get_order(order_number)


@router.get("/orders/session/{session_id}", response_model=list[OrderResponse])
async def get_session_orders(session_id: str):
    return await service.get_orders_by_session(session_id)
