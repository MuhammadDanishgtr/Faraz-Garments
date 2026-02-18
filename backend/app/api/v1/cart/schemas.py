from pydantic import BaseModel, Field


class AddToCartRequest(BaseModel):
    product_id: str
    name: str
    price: int
    quantity: int = Field(ge=1, default=1)
    size: str | None = None
    color: str | None = None
    image_url: str = ""


class UpdateCartItemRequest(BaseModel):
    quantity: int = Field(ge=0)


class CartItemResponse(BaseModel):
    product_id: str
    name: str
    price: int
    quantity: int
    size: str | None
    color: str | None
    image_url: str


class CartResponse(BaseModel):
    session_id: str
    items: list[CartItemResponse]
    total: int
    item_count: int
