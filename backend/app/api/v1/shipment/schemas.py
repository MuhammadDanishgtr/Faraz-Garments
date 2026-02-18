from pydantic import BaseModel
from app.api.v1.shipment.models import ShipmentStatus


class TrackingEventResponse(BaseModel):
    status: str
    location: str
    timestamp: str
    description: str


class ShipmentResponse(BaseModel):
    order_number: str
    tracking_number: str
    provider: str
    status: ShipmentStatus
    estimated_delivery: str
    receiver_name: str
    receiver_city: str
    events: list[TrackingEventResponse]
    created_at: str


class CreateShipmentRequest(BaseModel):
    order_number: str
    receiver_name: str
    receiver_phone: str
    receiver_address: str
    receiver_city: str
    weight: float = 0.5
