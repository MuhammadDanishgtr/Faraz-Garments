from fastapi import APIRouter, Query
from app.api.v1.products import service
from app.api.v1.products.models import ProductCategory
from app.api.v1.products.schemas import ProductResponse, ProductListResponse

router = APIRouter()


@router.get("", response_model=ProductListResponse)
async def list_products(
    category: ProductCategory | None = None,
    featured: bool | None = None,
    search: str | None = None,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=12, ge=1, le=50),
):
    return await service.get_products(category, featured, search, page, page_size)


@router.get("/featured", response_model=list[ProductResponse])
async def featured_products():
    return await service.get_featured_products()


@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(product_id: str):
    return await service.get_product(product_id)


@router.post("/seed")
async def seed_products():
    return await service.seed_products()
