from pydantic import BaseModel
from app.api.v1.products.models import ProductCategory


class ProductResponse(BaseModel):
    id: str
    name: str
    description: str
    price: int
    compare_at_price: int | None
    category: ProductCategory
    images: list[str]
    sizes: list[str]
    colors: list[str]
    fabric: str
    in_stock: bool
    stock_quantity: int
    featured: bool
    tags: list[str]


class ProductListResponse(BaseModel):
    products: list[ProductResponse]
    total: int
    page: int
    page_size: int
