import asyncio
import json
import logging
from typing import Callable, Any

import redis.asyncio as redis
from app.core.config import get_settings

logger = logging.getLogger(__name__)

_redis_client: redis.Redis | None = None
_handlers: dict[str, list[Callable]] = {}
_pubsub_task: asyncio.Task | None = None


async def init_event_bus():
    global _redis_client, _pubsub_task
    settings = get_settings()
    try:
        _redis_client = redis.from_url(settings.REDIS_URL, decode_responses=True)
        await _redis_client.ping()
        _pubsub_task = asyncio.create_task(_listen())
        logger.info("Redis event bus connected")
    except Exception as e:
        logger.warning(f"Redis not available, using direct call fallback: {e}")
        _redis_client = None


async def close_event_bus():
    global _redis_client, _pubsub_task
    if _pubsub_task:
        _pubsub_task.cancel()
        _pubsub_task = None
    if _redis_client:
        await _redis_client.close()
        _redis_client = None


def subscribe(event_type: str, handler: Callable):
    if event_type not in _handlers:
        _handlers[event_type] = []
    _handlers[event_type].append(handler)


async def publish(event_type: str, data: dict[str, Any]):
    message = json.dumps({"type": event_type, "data": data})

    if _redis_client:
        try:
            await _redis_client.publish("faraz_events", message)
            return
        except Exception as e:
            logger.warning(f"Redis publish failed, falling back to direct: {e}")

    # Direct call fallback
    await _dispatch(event_type, data)


async def _dispatch(event_type: str, data: dict[str, Any]):
    handlers = _handlers.get(event_type, [])
    for handler in handlers:
        try:
            await handler(data)
        except Exception as e:
            logger.error(f"Event handler error for {event_type}: {e}")


async def _listen():
    if not _redis_client:
        return
    pubsub = _redis_client.pubsub()
    await pubsub.subscribe("faraz_events")
    try:
        async for message in pubsub.listen():
            if message["type"] == "message":
                payload = json.loads(message["data"])
                await _dispatch(payload["type"], payload["data"])
    except asyncio.CancelledError:
        await pubsub.unsubscribe("faraz_events")
