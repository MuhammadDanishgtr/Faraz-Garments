from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    APP_NAME: str = "Faraz Garments API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False

    MONGODB_URL: str = "mongodb://localhost:27017"
    MONGODB_DB_NAME: str = "faraz_garments"

    REDIS_URL: str = "redis://localhost:6379"

    CORS_ORIGINS: list[str] = ["http://localhost:3000"]

    # JazzCash config
    JAZZCASH_MERCHANT_ID: str = ""
    JAZZCASH_PASSWORD: str = ""
    JAZZCASH_INTEGRITY_SALT: str = ""
    JAZZCASH_API_URL: str = "https://sandbox.jazzcash.com.pk/ApplicationAPI/API/2.0/Purchase/DoMWalletTransaction"

    # EasyPaisa config
    EASYPAISA_STORE_ID: str = ""
    EASYPAISA_HASH_KEY: str = ""
    EASYPAISA_API_URL: str = "https://easypay.easypaisa.com.pk/easypay/Index.jsf"

    # TCS config
    TCS_API_URL: str = "https://api.tcscourier.com"
    TCS_USERNAME: str = ""
    TCS_PASSWORD: str = ""
    TCS_ACCOUNT_NUMBER: str = ""

    # Bank transfer details
    BANK_NAME: str = "Meezan Bank"
    BANK_ACCOUNT_TITLE: str = "Faraz Garments"
    BANK_ACCOUNT_NUMBER: str = "0123456789012"
    BANK_IBAN: str = "PK00MEZN0000000000012345"

    # Circuit breaker
    CB_FAIL_MAX: int = 5
    CB_RESET_TIMEOUT: int = 30

    # Mock mode
    USE_MOCK_PAYMENTS: bool = True
    USE_MOCK_SHIPPING: bool = True

    # Admin
    ADMIN_PASSWORD: str = "admin123"
    ADMIN_SECRET_KEY: str = "change-me-in-production"

    model_config = {"env_file": ".env", "extra": "ignore"}


@lru_cache
def get_settings() -> Settings:
    return Settings()
