import asyncio
import json
from datetime import datetime
from typing import AsyncGenerator, Dict, Any

class SSEManager:
    def __init__(self):
        self.queue: asyncio.Queue = asyncio.Queue()

    async def emit(self, event_type: str, data: Dict[str, Any]):
        payload = {
            "event_type": event_type,
            "data": data,
            "timestamp": datetime.utcnow().isoformat() + "Z"
        }
        await self.queue.put(payload)

    async def event_generator(self) -> AsyncGenerator[str, None]:
        while True:
            payload = await self.queue.get()
            self.queue.task_done()
            if payload.get("event_type") == "STREAM_END":
                break
            yield f"data: {json.dumps(payload)}\n\n"
