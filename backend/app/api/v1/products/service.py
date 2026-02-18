from app.api.v1.products.models import Product, ProductCategory
from app.api.v1.products.schemas import ProductResponse, ProductListResponse
from app.core.exceptions import NotFoundException


async def get_products(
    category: ProductCategory | None = None,
    featured: bool | None = None,
    search: str | None = None,
    page: int = 1,
    page_size: int = 12,
) -> ProductListResponse:
    query = {}
    if category:
        query["category"] = category
    if featured is not None:
        query["featured"] = featured
    if search:
        query["name"] = {"$regex": search, "$options": "i"}

    total = await Product.find(query).count()
    products = (
        await Product.find(query)
        .skip((page - 1) * page_size)
        .limit(page_size)
        .to_list()
    )

    return ProductListResponse(
        products=[_to_response(p) for p in products],
        total=total,
        page=page,
        page_size=page_size,
    )


async def get_product(product_id: str) -> ProductResponse:
    product = await Product.get(product_id)
    if not product:
        raise NotFoundException("Product not found")
    return _to_response(product)


async def get_featured_products() -> list[ProductResponse]:
    products = await Product.find(Product.featured == True).limit(8).to_list()
    return [_to_response(p) for p in products]


async def seed_products():
    count = await Product.count()
    if count > 0:
        return {"message": f"Database already has {count} products. Skipping seed."}

    products = [
        Product(
            name="Classic White Shalwar Kameez",
            description="Premium cotton shalwar kameez in pristine white. Perfect for Friday prayers and formal occasions. Features fine stitching and comfortable fit.",
            price=350000,
            compare_at_price=450000,
            category=ProductCategory.MEN_SHALWAR_KAMEEZ,
            images=["/images/products/men-white-sk.jpg"],
            sizes=["S", "M", "L", "XL", "XXL"],
            colors=["White"],
            fabric="Premium Cotton",
            in_stock=True,
            stock_quantity=50,
            featured=True,
            tags=["formal", "cotton", "bestseller"],
        ),
        Product(
            name="Navy Blue Wash & Wear Shalwar Kameez",
            description="Easy-care wash and wear fabric in elegant navy blue. Wrinkle-resistant and perfect for daily wear.",
            price=280000,
            category=ProductCategory.MEN_SHALWAR_KAMEEZ,
            images=["/images/products/men-navy-sk.jpg"],
            sizes=["S", "M", "L", "XL"],
            colors=["Navy Blue"],
            fabric="Wash & Wear",
            in_stock=True,
            stock_quantity=35,
            featured=True,
            tags=["casual", "wash-and-wear"],
        ),
        Product(
            name="Embroidered Kurta - Forest Green",
            description="Beautifully embroidered kurta in forest green with gold thread work on collar and cuffs. Ideal for Eid and weddings.",
            price=520000,
            compare_at_price=650000,
            category=ProductCategory.MEN_KURTA,
            images=["/images/products/men-green-kurta.jpg"],
            sizes=["M", "L", "XL"],
            colors=["Forest Green"],
            fabric="Jamawar",
            in_stock=True,
            stock_quantity=20,
            featured=True,
            tags=["festive", "embroidered", "eid"],
        ),
        Product(
            name="Prince Coat - Black Velvet",
            description="Luxurious black velvet prince coat with intricate gold embroidery. Perfect for weddings and formal events.",
            price=850000,
            category=ProductCategory.MEN_WAISTCOAT,
            images=["/images/products/men-black-waistcoat.jpg"],
            sizes=["M", "L", "XL"],
            colors=["Black"],
            fabric="Velvet",
            in_stock=True,
            stock_quantity=15,
            featured=True,
            tags=["wedding", "formal", "luxury"],
        ),
        Product(
            name="Lawn 3-Piece Unstitched - Rose Garden",
            description="Premium lawn 3-piece unstitched suit with digital print dupatta. Shirt (2.5m), Trouser (2.5m), Dupatta (2.5m).",
            price=420000,
            compare_at_price=550000,
            category=ProductCategory.WOMEN_UNSTITCHED,
            images=["/images/products/women-lawn-rose.jpg"],
            sizes=["Unstitched"],
            colors=["Pink", "White"],
            fabric="Premium Lawn",
            in_stock=True,
            stock_quantity=40,
            featured=True,
            tags=["summer", "lawn", "digital-print"],
        ),
        Product(
            name="Chiffon Embroidered Ready-to-Wear",
            description="Elegant chiffon ready-to-wear suit with hand-embroidered front and sleeves. Includes matching dupatta.",
            price=680000,
            category=ProductCategory.WOMEN_READY_TO_WEAR,
            images=["/images/products/women-chiffon-rtw.jpg"],
            sizes=["S", "M", "L"],
            colors=["Maroon"],
            fabric="Chiffon",
            in_stock=True,
            stock_quantity=25,
            featured=True,
            tags=["party", "embroidered", "chiffon"],
        ),
        Product(
            name="Bridal Luxury Collection - Royal Red",
            description="Exquisite bridal dress with heavy zardozi and dabka work. Includes lehenga, choli, and dupatta. Pure organza fabric.",
            price=4500000,
            category=ProductCategory.WOMEN_LUXURY,
            images=["/images/products/women-bridal-red.jpg"],
            sizes=["Custom"],
            colors=["Royal Red"],
            fabric="Pure Organza",
            in_stock=True,
            stock_quantity=5,
            featured=True,
            tags=["bridal", "wedding", "luxury", "zardozi"],
        ),
        Product(
            name="Kids Kurta Pajama - Sky Blue",
            description="Comfortable cotton kurta pajama set for boys. Soft fabric perfect for Eid celebrations and family gatherings.",
            price=180000,
            category=ProductCategory.KIDS_BOYS,
            images=["/images/products/kids-blue-kurta.jpg"],
            sizes=["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
            colors=["Sky Blue"],
            fabric="Cotton",
            in_stock=True,
            stock_quantity=30,
            featured=True,
            tags=["kids", "eid", "cotton"],
        ),
        Product(
            name="Girls Gharara Set - Purple",
            description="Adorable gharara set for girls with sequin work. Perfect for weddings and festive occasions.",
            price=220000,
            category=ProductCategory.KIDS_GIRLS,
            images=["/images/products/kids-purple-gharara.jpg"],
            sizes=["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
            colors=["Purple"],
            fabric="Net & Silk",
            in_stock=True,
            stock_quantity=20,
            tags=["kids", "festive", "sequin"],
        ),
        Product(
            name="Men's Khussa - Traditional Brown",
            description="Handcrafted traditional Multani khussa with intricate thread work. Comfortable and stylish.",
            price=150000,
            category=ProductCategory.ACCESSORIES,
            images=["/images/products/khussa-brown.jpg"],
            sizes=["7", "8", "9", "10", "11"],
            colors=["Brown"],
            fabric="Leather",
            in_stock=True,
            stock_quantity=40,
            tags=["khussa", "traditional", "handcrafted"],
        ),
        Product(
            name="Cotton Shalwar Kameez - Olive Green",
            description="Everyday comfort cotton shalwar kameez in olive green. Breathable fabric ideal for Pakistani summers.",
            price=250000,
            category=ProductCategory.MEN_SHALWAR_KAMEEZ,
            images=["/images/products/men-olive-sk.jpg"],
            sizes=["S", "M", "L", "XL", "XXL"],
            colors=["Olive Green"],
            fabric="Cotton",
            in_stock=True,
            stock_quantity=45,
            tags=["casual", "summer", "cotton"],
        ),
        Product(
            name="Organza Dupatta - Golden",
            description="Pure organza dupatta with hand-sprayed golden shimmer and four-sided border. Pairs beautifully with any outfit.",
            price=180000,
            category=ProductCategory.ACCESSORIES,
            images=["/images/products/dupatta-golden.jpg"],
            sizes=["Free Size"],
            colors=["Golden"],
            fabric="Organza",
            in_stock=True,
            stock_quantity=35,
            tags=["dupatta", "accessory", "golden"],
        ),
    ]

    await Product.insert_many(products)
    return {"message": f"Seeded {len(products)} products"}


def _to_response(product: Product) -> ProductResponse:
    return ProductResponse(
        id=str(product.id),
        name=product.name,
        description=product.description,
        price=product.price,
        compare_at_price=product.compare_at_price,
        category=product.category,
        images=product.images,
        sizes=product.sizes,
        colors=product.colors,
        fabric=product.fabric,
        in_stock=product.in_stock,
        stock_quantity=product.stock_quantity,
        featured=product.featured,
        tags=product.tags,
    )
