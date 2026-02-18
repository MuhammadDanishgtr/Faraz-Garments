from beanie import init_beanie
from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import get_settings

_client: AsyncIOMotorClient | None = None


async def init_db():
    global _client
    settings = get_settings()
    _client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = _client[settings.MONGODB_DB_NAME]

    from app.api.v1.cart.models import Cart
    from app.api.v1.checkout.models import Order
    from app.api.v1.shipment.models import Shipment
    from app.api.v1.products.models import Product

    await init_beanie(database=db, document_models=[Cart, Order, Shipment, Product])


async def close_db():
    global _client
    if _client:
        _client.close()
        _client = None
