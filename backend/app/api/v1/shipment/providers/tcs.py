import logging
import uuid
from datetime import datetime, timedelta

import httpx
from app.core.config import get_settings
from app.core.circuit_breaker import get_breaker
from app.core.exceptions import ShippingException

logger = logging.getLogger(__name__)
breaker = get_breaker("tcs")


async def book_shipment(
    order_number: str,
    receiver_name: str,
    receiver_phone: str,
    receiver_address: str,
    receiver_city: str,
    weight: float = 0.5,
) -> dict:
    settings = get_settings()

    if settings.USE_MOCK_SHIPPING:
        return _mock_booking(order_number, receiver_city, weight)

    return await _real_booking(
        order_number, receiver_name, receiver_phone,
        receiver_address, receiver_city, weight,
    )


def _mock_booking(order_number: str, city: str, weight: float) -> dict:
    tracking_number = f"TCS-{uuid.uuid4().hex[:10].upper()}"
    estimated = datetime.utcnow() + timedelta(days=3 if city == "Karachi" else 5)

    return {
        "tracking_number": tracking_number,
        "status": "booked",
        "estimated_delivery": estimated.strftime("%Y-%m-%d"),
        "cost": 20000,  # Rs. 200 in paisa
        "provider": "tcs",
    }


@breaker
async def _real_booking(
    order_number: str,
    receiver_name: str,
    receiver_phone: str,
    receiver_address: str,
    receiver_city: str,
    weight: float,
) -> dict:
    """Real TCS API call - configure credentials to use."""
    settings = get_settings()

    data = {
        "userName": settings.TCS_USERNAME,
        "password": settings.TCS_PASSWORD,
        "accountNo": settings.TCS_ACCOUNT_NUMBER,
        "consigneeName": receiver_name,
        "consigneeAddress": receiver_address,
        "consigneeMobNo": receiver_phone,
        "destinationCityName": receiver_city,
        "weight": str(weight),
        "pieces": "1",
        "codAmount": "0",
        "customerReferenceNo": order_number,
        "services": "O",
        "productDetails": "Clothing",
    }

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(
            f"{settings.TCS_API_URL}/api/booking",
            json=data,
        )
        result = response.json()

    if response.status_code != 200:
        raise ShippingException(f"TCS booking failed: {result}")

    return {
        "tracking_number": result.get("consignmentNo", ""),
        "status": "booked",
        "estimated_delivery": result.get("estimatedDelivery", ""),
        "cost": 20000,
        "provider": "tcs",
    }


async def track_shipment(tracking_number: str) -> dict:
    settings = get_settings()

    if settings.USE_MOCK_SHIPPING:
        return _mock_tracking(tracking_number)

    return await _real_tracking(tracking_number)


def _mock_tracking(tracking_number: str) -> dict:
    return {
        "tracking_number": tracking_number,
        "status": "in_transit",
        "events": [
            {
                "status": "booked",
                "location": "Karachi",
                "timestamp": (datetime.utcnow() - timedelta(days=2)).isoformat(),
                "description": "Shipment booked",
            },
            {
                "status": "picked_up",
                "location": "Karachi",
                "timestamp": (datetime.utcnow() - timedelta(days=1)).isoformat(),
                "description": "Picked up from sender",
            },
            {
                "status": "in_transit",
                "location": "Lahore Hub",
                "timestamp": datetime.utcnow().isoformat(),
                "description": "In transit to destination",
            },
        ],
    }


@breaker
async def _real_tracking(tracking_number: str) -> dict:
    settings = get_settings()

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.get(
            f"{settings.TCS_API_URL}/api/tracking/{tracking_number}",
        )
        return response.json()
