from typing import Dict, Any, Optional
from .base import BaseTool
from ..memory.memory_manager import MemoryManager

class MemoryTool(BaseTool):
    name: str = "memory"
    description: str = "Retrieves previously researched startup insights, competitors, market benchmarks, and user preferences from persistent SQLite memory."

    async def execute(self, action: str, query: Optional[str] = None, session_id: Optional[str] = None, **kwargs) -> Dict[str, Any]:
        if action == "retrieve":
            memories = await MemoryManager.retrieve_relevant_memories(query or "", limit=kwargs.get("limit", 5))
            return {
                "action": "retrieve",
                "count": len(memories),
                "memories": [m.model_dump() for m in memories],
                "status": "success"
            }
        elif action == "store":
            memory_id = await MemoryManager.store_memory(
                session_id=session_id or "default_session",
                category=kwargs.get("category", "general_finding"),
                topic=kwargs.get("topic", "Research Insight"),
                content=kwargs.get("content", ""),
                source_url=kwargs.get("source_url")
            )
            return {
                "action": "store",
                "memory_id": memory_id,
                "status": "success"
            }
        else:
            return {"error": f"Unsupported memory action: {action}", "status": "error"}
