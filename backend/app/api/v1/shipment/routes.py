from fastapi import APIRouter
from app.api.v1.shipment import service
from app.api.v1.shipment.schemas import ShipmentResponse, CreateShipmentRequest

router = APIRouter()


@router.post("", response_model=ShipmentResponse)
async def create_shipment(req: CreateShipmentRequest):
    return await service.create_shipment(
        order_number=req.order_number,
        receiver_name=req.receiver_name,
        receiver_phone=req.receiver_phone,
        receiver_address=req.receiver_address,
        receiver_city=req.receiver_city,
        weight=req.weight,
    )


@router.get("/order/{order_number}", response_model=ShipmentResponse)
async def get_shipment(order_number: str):
    return await service.get_shipment(order_number)


@router.get("/track/{tracking_number}", response_model=ShipmentResponse)
async def track_shipment(tracking_number: str):
    return await service.track(tracking_number)
