from datetime import datetime
from beanie import Document
from pydantic import BaseModel, Field


class CartItem(BaseModel):
    product_id: str
    name: str
    price: int  # in paisa
    quantity: int = Field(ge=1)
    size: str | None = None
    color: str | None = None
    image_url: str = ""


class Cart(Document):
    session_id: str
    items: list[CartItem] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "carts"
        indexes = ["session_id"]

    @property
    def total(self) -> int:
        return sum(item.price * item.quantity for item in self.items)

    @property
    def item_count(self) -> int:
        return sum(item.quantity for item in self.items)
