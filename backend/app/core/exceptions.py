from fastapi import Request
from fastapi.responses import JSONResponse
import pybreaker
import logging

logger = logging.getLogger(__name__)


class AppException(Exception):
    def __init__(self, status_code: int, detail: str):
        self.status_code = status_code
        self.detail = detail


class NotFoundException(AppException):
    def __init__(self, detail: str = "Resource not found"):
        super().__init__(404, detail)


class BadRequestException(AppException):
    def __init__(self, detail: str = "Bad request"):
        super().__init__(400, detail)


class PaymentException(AppException):
    def __init__(self, detail: str = "Payment processing failed"):
        super().__init__(502, detail)


class ShippingException(AppException):
    def __init__(self, detail: str = "Shipping service unavailable"):
        super().__init__(502, detail)


class UnauthorizedException(AppException):
    def __init__(self, detail: str = "Unauthorized"):
        super().__init__(401, detail)


async def app_exception_handler(request: Request, exc: AppException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": exc.detail},
    )


async def circuit_breaker_handler(request: Request, exc: pybreaker.CircuitBreakerError):
    logger.warning(f"Circuit breaker open: {exc}")
    return JSONResponse(
        status_code=503,
        content={"error": "Service temporarily unavailable. Please try again later."},
    )
