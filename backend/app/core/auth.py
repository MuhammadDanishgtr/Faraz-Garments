import hashlib
import hmac
import time

from fastapi import Header

from app.core.config import get_settings
from app.core.exceptions import UnauthorizedException


def create_admin_token() -> str:
    settings = get_settings()
    timestamp = str(int(time.time()))
    signature = hmac.new(
        settings.ADMIN_SECRET_KEY.encode(),
        timestamp.encode(),
        hashlib.sha256,
    ).hexdigest()
    return f"{timestamp}.{signature}"


def verify_admin_token(token: str) -> bool:
    settings = get_settings()
    parts = token.split(".")
    if len(parts) != 2:
        return False
    timestamp, signature = parts
    expected = hmac.new(
        settings.ADMIN_SECRET_KEY.encode(),
        timestamp.encode(),
        hashlib.sha256,
    ).hexdigest()
    return hmac.compare_digest(signature, expected)


async def require_admin(authorization: str = Header(...)) -> None:
    if not authorization.startswith("Bearer "):
        raise UnauthorizedException("Missing Bearer token")
    token = authorization[7:]
    if not verify_admin_token(token):
        raise UnauthorizedException("Invalid or expired token")
