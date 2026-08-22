import asyncio
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from contextlib import asynccontextmanager

from .config import settings
from .memory.database import init_db
from .memory.memory_manager import MemoryManager
from .models.api import ResearchRequest, MemoryResponse, HealthResponse
from .services.event_stream import SSEManager
from .agent.engine import StartupIntelAgent

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize SQLite database schema and FTS5 indices
    await init_db()
    print("[StartupIntel] SQLite Database and Memory Subsystem Initialized.")
    yield

app = FastAPI(
    title="StartupIntel API",
    description="Autonomous Startup Intelligence Agent with Plan, Tools, Memory, and Re-planning",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(
        status="healthy",
        search_provider=settings.SEARCH_PROVIDER,
        llm_provider=settings.LLM_PROVIDER,
        database_connected=True
    )

@app.post("/api/research/stream")
async def research_stream(request: ResearchRequest):
    """
    Server-Sent Events (SSE) endpoint streaming real-time agent execution lifecycle.
    """
    sse_manager = SSEManager()
    agent = StartupIntelAgent(sse_manager)

    # Launch agent task concurrently so SSE events stream in real-time
    asyncio.create_task(agent.run(request.question, request.session_id))

    return StreamingResponse(
        sse_manager.event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no"
        }
    )

@app.get("/api/memory")
async def get_memories():
    """Retrieve all persistent SQLite research memories"""
    memories = await MemoryManager.list_all_memories(limit=60)
    return {
        "memories": [m.model_dump() for m in memories],
        "total_count": len(memories)
    }

@app.delete("/api/memory")
async def clear_memory():
    """Clear memory store for clean demo sessions"""
    await MemoryManager.clear_all_memories()
    return {"message": "All persistent memory records successfully reset."}
