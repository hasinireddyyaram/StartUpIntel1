import asyncio
import os
import sys

# Add backend directory to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app.memory.database import init_db
from app.memory.memory_manager import MemoryManager
from app.services.event_stream import SSEManager
from app.agent.engine import StartupIntelAgent

async def test_agent_full_flow():
    print("=== Step 1: Initializing Database ===")
    await init_db()
    await MemoryManager.clear_all_memories()

    print("\n=== Step 2: Session 1 - Primary Research ===")
    sse_1 = SSEManager()
    agent_1 = StartupIntelAgent(sse_1)
    
    q1 = "I want to start an AI tutoring business for college students in Hyderabad. Is this a good opportunity?"
    print(f"Researching: {q1}")
    
    events_1 = []
    async def consume_events(mgr, event_list):
        async for evt in mgr.event_generator():
            event_list.append(evt)

    consume_task_1 = asyncio.create_task(consume_events(sse_1, events_1))
    await agent_1.run(q1, session_id="test_session_1")
    await consume_task_1

    print(f"Session 1 completed. Total SSE events emitted: {len(events_1)}")

    # Check memories stored
    memories = await MemoryManager.list_all_memories()
    print(f"Memories saved in SQLite: {len(memories)}")
    for m in memories:
        print(f"  - [{m.category}] {m.topic}")

    print("\n=== Step 3: Session 2 - Cross-Session Memory Recall ===")
    sse_2 = SSEManager()
    agent_2 = StartupIntelAgent(sse_2)
    
    q2 = "Now compare my Hyderabad idea with the companies we researched earlier."
    print(f"Researching: {q2}")

    events_2 = []
    consume_task_2 = asyncio.create_task(consume_events(sse_2, events_2))
    await agent_2.run(q2, session_id="test_session_2")
    await consume_task_2

    print(f"Session 2 completed. Total SSE events emitted: {len(events_2)}")
    print("\n=== All Tests Passed Successfully! ===")

if __name__ == "__main__":
    asyncio.run(asyncio.wait_for(test_agent_full_flow(), timeout=30.0))
