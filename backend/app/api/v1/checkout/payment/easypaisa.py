import hashlib
import logging
from datetime import datetime

import httpx
from app.core.config import get_settings
from app.core.circuit_breaker import get_breaker
from app.core.exceptions import PaymentException

logger = logging.getLogger(__name__)
breaker = get_breaker("easypaisa")


async def initiate_payment(order_number: str, amount: int, phone: str) -> dict:
    settings = get_settings()

    if settings.USE_MOCK_PAYMENTS:
        return _mock_response(order_number, amount, phone)

    return await _real_payment(order_number, amount, phone)


def _mock_response(order_number: str, amount: int, phone: str) -> dict:
    return {
        "responseCode": "0000",
        "responseDesc": "Transaction processed successfully",
        "transactionId": f"EP-{order_number}",
        "storeId": "mock_store",
        "orderId": order_number,
        "amount": str(amount / 100),
        "mobileNumber": phone,
        "transactionDateTime": datetime.utcnow().isoformat(),
        "transaction_id": f"EP-{order_number}",
        "status": "completed",
    }


@breaker
async def _real_payment(order_number: str, amount: int, phone: str) -> dict:
    """Real EasyPaisa API call - uncomment and configure to use."""
    settings = get_settings()

    data = {
        "storeId": settings.EASYPAISA_STORE_ID,
        "orderId": order_number,
        "transactionAmount": str(amount / 100),
        "mobileAccountNo": phone,
        "transactionType": "MA",
    }

    # Generate hash
    hash_string = f"{data['storeId']}{data['orderId']}{data['transactionAmount']}"
    data["encryptedHashRequest"] = hashlib.sha256(
        (hash_string + settings.EASYPAISA_HASH_KEY).encode()
    ).hexdigest()

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(settings.EASYPAISA_API_URL, json=data)
        result = response.json()

    if result.get("responseCode") != "0000":
        raise PaymentException(f"EasyPaisa payment failed: {result.get('responseDesc')}")

    result["transaction_id"] = result.get("transactionId", "")
    result["status"] = "completed"
    return result
