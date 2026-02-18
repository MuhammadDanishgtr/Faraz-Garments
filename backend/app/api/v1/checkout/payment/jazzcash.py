import hashlib
import hmac
import logging
from datetime import datetime

import httpx
from app.core.config import get_settings
from app.core.circuit_breaker import get_breaker
from app.core.exceptions import PaymentException

logger = logging.getLogger(__name__)
breaker = get_breaker("jazzcash")


async def initiate_payment(order_number: str, amount: int, phone: str) -> dict:
    settings = get_settings()

    if settings.USE_MOCK_PAYMENTS:
        return _mock_response(order_number, amount, phone)

    return await _real_payment(order_number, amount, phone)


def _mock_response(order_number: str, amount: int, phone: str) -> dict:
    return {
        "pp_ResponseCode": "000",
        "pp_ResponseMessage": "Transaction successful",
        "pp_TxnRefNo": f"JC-{order_number}",
        "pp_Amount": str(amount),
        "pp_MobileNumber": phone,
        "pp_TxnDateTime": datetime.utcnow().strftime("%Y%m%d%H%M%S"),
        "transaction_id": f"JC-{order_number}",
        "status": "completed",
    }


@breaker
async def _real_payment(order_number: str, amount: int, phone: str) -> dict:
    """Real JazzCash API call - uncomment and configure to use."""
    settings = get_settings()
    txn_datetime = datetime.utcnow().strftime("%Y%m%d%H%M%S")

    data = {
        "pp_Language": "EN",
        "pp_MerchantID": settings.JAZZCASH_MERCHANT_ID,
        "pp_Password": settings.JAZZCASH_PASSWORD,
        "pp_TxnRefNo": f"JC-{order_number}",
        "pp_Amount": str(amount),
        "pp_TxnCurrency": "PKR",
        "pp_TxnDateTime": txn_datetime,
        "pp_BillReference": order_number,
        "pp_Description": f"Payment for order {order_number}",
        "pp_MobileNumber": phone,
        "pp_TxnType": "MWALLET",
    }

    # Generate hash
    sorted_values = "".join(str(data[k]) for k in sorted(data.keys()))
    hash_string = settings.JAZZCASH_INTEGRITY_SALT + "&" + sorted_values
    data["pp_SecureHash"] = hmac.new(
        settings.JAZZCASH_INTEGRITY_SALT.encode(),
        hash_string.encode(),
        hashlib.sha256,
    ).hexdigest()

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(settings.JAZZCASH_API_URL, json=data)
        result = response.json()

    if result.get("pp_ResponseCode") != "000":
        raise PaymentException(f"JazzCash payment failed: {result.get('pp_ResponseMessage')}")

    result["transaction_id"] = result.get("pp_TxnRefNo", "")
    result["status"] = "completed"
    return result
