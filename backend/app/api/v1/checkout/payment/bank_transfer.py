from app.core.config import get_settings


def get_bank_details(order_number: str, amount: int) -> dict:
    settings = get_settings()
    return {
        "bank_name": settings.BANK_NAME,
        "account_title": settings.BANK_ACCOUNT_TITLE,
        "account_number": settings.BANK_ACCOUNT_NUMBER,
        "iban": settings.BANK_IBAN,
        "order_number": order_number,
        "amount": amount,
        "instructions": (
            f"Please transfer Rs. {amount / 100:,.0f} to the above account. "
            f"Use order number '{order_number}' as payment reference. "
            "Send screenshot of payment receipt via WhatsApp to 0300-1234567. "
            "Your order will be confirmed within 24 hours of payment verification."
        ),
    }
