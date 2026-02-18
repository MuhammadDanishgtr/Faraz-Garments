from pydantic import BaseModel
from app.api.v1.products.models import ProductCategory


class AdminLoginRequest(BaseModel):
    password: str


class AdminLoginResponse(BaseModel):
    token: str


class CreateProductRequest(BaseModel):
    name: str
    description: str
    price: int
    compare_at_price: int | None = None
    category: ProductCategory
    images: list[str] = []
    sizes: list[str] = []
    colors: list[str] = []
    fabric: str = ""
    in_stock: bool = True
    stock_quantity: int = 0
    featured: bool = False
    tags: list[str] = []


class UpdateProductRequest(BaseModel):
    name: str | None = None
    description: str | None = None
    price: int | None = None
    compare_at_price: int | None = None
    category: ProductCategory | None = None
    images: list[str] | None = None
    sizes: list[str] | None = None
    colors: list[str] | None = None
    fabric: str | None = None
    in_stock: bool | None = None
    stock_quantity: int | None = None
    featured: bool | None = None
    tags: list[str] | None = None


class UpdateOrderStatusRequest(BaseModel):
    status: str
