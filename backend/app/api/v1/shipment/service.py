import logging
from datetime import datetime

from app.api.v1.shipment.models import Shipment, ShipmentStatus, TrackingEvent
from app.api.v1.shipment.schemas import ShipmentResponse
from app.api.v1.shipment.providers import tcs
from app.core.events import subscribe
from app.core.exceptions import NotFoundException

logger = logging.getLogger(__name__)


def register_event_handlers():
    subscribe("order.confirmed", handle_order_confirmed)


async def handle_order_confirmed(data: dict):
    """Auto-create shipment when order is confirmed."""
    try:
        addr = data["shipping_address"]
        await create_shipment(
            order_number=data["order_number"],
            receiver_name=addr["full_name"],
            receiver_phone=addr["phone"],
            receiver_address=f"{addr['address_line1']} {addr.get('address_line2', '')}".strip(),
            receiver_city=addr["city"],
        )
        logger.info(f"Shipment created for order {data['order_number']}")
    except Exception as e:
        logger.error(f"Failed to create shipment for {data['order_number']}: {e}")


async def create_shipment(
    order_number: str,
    receiver_name: str,
    receiver_phone: str,
    receiver_address: str,
    receiver_city: str,
    weight: float = 0.5,
) -> ShipmentResponse:
    booking = await tcs.book_shipment(
        order_number, receiver_name, receiver_phone,
        receiver_address, receiver_city, weight,
    )

    shipment = Shipment(
        order_number=order_number,
        tracking_number=booking["tracking_number"],
        provider=booking["provider"],
        status=ShipmentStatus.BOOKED,
        estimated_delivery=booking["estimated_delivery"],
        weight=weight,
        receiver_name=receiver_name,
        receiver_phone=receiver_phone,
        receiver_address=receiver_address,
        receiver_city=receiver_city,
        events=[
            TrackingEvent(
                status="booked",
                location="Karachi",
                description="Shipment booked with TCS",
            )
        ],
    )
    await shipment.insert()

    # Update order with tracking number
    from app.api.v1.checkout.models import Order
    order = await Order.find_one(Order.order_number == order_number)
    if order:
        order.tracking_number = booking["tracking_number"]
        await order.save()

    return _to_response(shipment)


async def get_shipment(order_number: str) -> ShipmentResponse:
    shipment = await Shipment.find_one(Shipment.order_number == order_number)
    if not shipment:
        raise NotFoundException("Shipment not found")
    return _to_response(shipment)


async def track(tracking_number: str) -> ShipmentResponse:
    shipment = await Shipment.find_one(Shipment.tracking_number == tracking_number)
    if not shipment:
        raise NotFoundException("Shipment not found")

    # Get latest tracking from TCS
    tracking_data = await tcs.track_shipment(tracking_number)
    if tracking_data.get("events"):
        shipment.events = [TrackingEvent(**e) for e in tracking_data["events"]]
        shipment.status = ShipmentStatus(tracking_data.get("status", shipment.status))
        shipment.updated_at = datetime.utcnow()
        await shipment.save()

    return _to_response(shipment)


def _to_response(shipment: Shipment) -> ShipmentResponse:
    return ShipmentResponse(
        order_number=shipment.order_number,
        tracking_number=shipment.tracking_number,
        provider=shipment.provider,
        status=shipment.status,
        estimated_delivery=shipment.estimated_delivery,
        receiver_name=shipment.receiver_name,
        receiver_city=shipment.receiver_city,
        events=[
            {
                "status": e.status,
                "location": e.location,
                "timestamp": e.timestamp.isoformat(),
                "description": e.description,
            }
            for e in shipment.events
        ],
        created_at=shipment.created_at.isoformat(),
    )
