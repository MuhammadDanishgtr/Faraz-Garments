from datetime import datetime
from enum import Enum
from beanie import Document
from pydantic import Field


class ProductCategory(str, Enum):
    MEN_SHALWAR_KAMEEZ = "men_shalwar_kameez"
    MEN_KURTA = "men_kurta"
    MEN_WAISTCOAT = "men_waistcoat"
    WOMEN_UNSTITCHED = "women_unstitched"
    WOMEN_READY_TO_WEAR = "women_ready_to_wear"
    WOMEN_LUXURY = "women_luxury"
    KIDS_BOYS = "kids_boys"
    KIDS_GIRLS = "kids_girls"
    ACCESSORIES = "accessories"


class Product(Document):
    name: str
    description: str
    price: int  # in paisa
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
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "products"
        indexes = ["category", "featured"]
