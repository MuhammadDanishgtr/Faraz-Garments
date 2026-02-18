import pybreaker
from app.core.config import get_settings

_breakers: dict[str, pybreaker.CircuitBreaker] = {}


def get_breaker(name: str) -> pybreaker.CircuitBreaker:
    if name not in _breakers:
        settings = get_settings()
        _breakers[name] = pybreaker.CircuitBreaker(
            fail_max=settings.CB_FAIL_MAX,
            reset_timeout=settings.CB_RESET_TIMEOUT,
            name=name,
        )
    return _breakers[name]


def get_all_breakers() -> dict[str, dict]:
    return {
        name: {
            "state": str(cb.current_state),
            "fail_count": cb.fail_counter,
            "fail_max": cb.fail_max,
            "reset_timeout": cb.reset_timeout,
        }
        for name, cb in _breakers.items()
    }
