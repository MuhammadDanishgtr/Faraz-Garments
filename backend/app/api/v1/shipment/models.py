from datetime import datetime
from enum import Enum
from beanie import Document
from pydantic import BaseModel, Field


class ShipmentStatus(str, Enum):
    PENDING = "pending"
    BOOKED = "booked"
    PICKED_UP = "picked_up"
    IN_TRANSIT = "in_transit"
    OUT_FOR_DELIVERY = "out_for_delivery"
    DELIVERED = "delivered"
    RETURNED = "returned"


class TrackingEvent(BaseModel):
    status: str
    location: str = ""
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    description: str = ""


class Shipment(Document):
    order_number: str
    tracking_number: str = ""
    provider: str = "tcs"
    status: ShipmentStatus = ShipmentStatus.PENDING
    estimated_delivery: str = ""
    weight: float = 0.5  # kg
    events: list[TrackingEvent] = []
    receiver_name: str = ""
    receiver_phone: str = ""
    receiver_address: str = ""
    receiver_city: str = ""
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "shipments"
        indexes = ["order_number", "tracking_number"]
