from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pybreaker

from app.core.config import get_settings
from app.core.database import init_db, close_db
from app.core.events import init_event_bus, close_event_bus
from app.core.exceptions import (
    AppException,
    app_exception_handler,
    circuit_breaker_handler,
)
from app.core.circuit_breaker import get_all_breakers


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    await init_event_bus()
    # Register event handlers
    from app.api.v1.shipment.service import register_event_handlers
    register_event_handlers()
    yield
    await close_event_bus()
    await close_db()


settings = get_settings()

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(AppException, app_exception_handler)
app.add_exception_handler(pybreaker.CircuitBreakerError, circuit_breaker_handler)

# Routers
from app.api.v1.cart.routes import router as cart_router
from app.api.v1.checkout.routes import router as checkout_router
from app.api.v1.shipment.routes import router as shipment_router
from app.api.v1.products.routes import router as products_router
from app.api.v1.admin.routes import router as admin_router

app.include_router(cart_router, prefix="/api/v1/cart", tags=["Cart"])
app.include_router(checkout_router, prefix="/api/v1/checkout", tags=["Checkout"])
app.include_router(shipment_router, prefix="/api/v1/shipment", tags=["Shipment"])
app.include_router(products_router, prefix="/api/v1/products", tags=["Products"])
app.include_router(admin_router, prefix="/api/v1/admin", tags=["Admin"])


@app.get("/health")
async def health():
    return {"status": "ok", "version": settings.APP_VERSION}


@app.get("/admin/circuit-breakers")
async def circuit_breakers():
    return get_all_breakers()

