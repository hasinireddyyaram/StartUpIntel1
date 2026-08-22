import uuid
import json
import re
from typing import List, Optional, Dict, Any
from .database import get_db_connection
from ..models.report import MemoryItem

class MemoryManager:
    @staticmethod
    async def create_or_get_session(session_id: str, title: str, user_goal: str) -> str:
        async with get_db_connection() as db:
            cursor = await db.execute("SELECT id FROM sessions WHERE id = ?", (session_id,))
            row = await cursor.fetchone()
            if not row:
                await db.execute(
                    "INSERT INTO sessions (id, title, user_goal) VALUES (?, ?, ?)",
                    (session_id, title, user_goal)
                )
                await db.commit()
            return session_id

    @staticmethod
    async def store_memory(
        session_id: str,
        category: str,
        topic: str,
        content: str,
        source_url: Optional[str] = None
    ) -> str:
        memory_id = str(uuid.uuid4())
        async with get_db_connection() as db:
            await db.execute(
                """
                INSERT INTO research_memories (id, session_id, category, topic, content, source_url)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (memory_id, session_id, category, topic, content, source_url)
            )
            
            # If category is competitor or startup_idea, also track in entities
            if category in ["competitor", "startup_idea"]:
                await db.execute(
                    """
                    INSERT INTO entities (name, entity_type, details_json, last_observed)
                    VALUES (?, ?, ?, CURRENT_TIMESTAMP)
                    ON CONFLICT(name) DO UPDATE SET
                        details_json = excluded.details_json,
                        last_observed = CURRENT_TIMESTAMP
                    """,
                    (topic, category, json.dumps({"content": content, "source": source_url}))
                )
            
            await db.commit()
        return memory_id

    @staticmethod
    async def retrieve_relevant_memories(
        query: str,
        limit: int = 5,
        exclude_session_id: Optional[str] = None
    ) -> List[MemoryItem]:
        """
        Retrieves relevant historical memories using FTS5 search with fallback keyword scoring.
        Ensures cross-session recall so prior research directly impacts current investigations.
        """
        tokens = [re.sub(r'[^a-zA-Z0-9]', '', word.lower()) for word in query.split()]
        tokens = [t for t in tokens if len(t) > 2 and t not in {
            "what", "where", "which", "how", "why", "the", "and", "for", "with", "this", "that", "want", "start", "business", "idea"
        }]

        memories: List[MemoryItem] = []

        async with get_db_connection() as db:
            db.row_factory = None
            
            # Try FTS5 search first if available
            fts_query = " OR ".join([f'"{t}"*' for t in tokens[:6]]) if tokens else ""
            if fts_query:
                try:
                    sql = """
                        SELECT rm.id, rm.session_id, rm.category, rm.topic, rm.content, rm.source_url, rm.created_at
                        FROM research_memories rm
                        JOIN memories_fts fts ON rm.rowid = fts.rowid
                        WHERE memories_fts MATCH ?
                    """
                    params = [fts_query]
                    if exclude_session_id:
                        sql += " AND rm.session_id != ?"
                        params.append(exclude_session_id)
                    sql += " ORDER BY rank LIMIT ?"
                    params.append(limit)

                    cursor = await db.execute(sql, params)
                    rows = await cursor.fetchall()
                    for r in rows:
                        memories.append(MemoryItem(
                            id=r[0], session_id=r[1], category=r[2], topic=r[3],
                            content=r[4], source_url=r[5], created_at=str(r[6])
                        ))
                except Exception:
                    pass

            # If FTS returned few or failed, use token LIKE search
            if len(memories) < limit and tokens:
                like_clauses = " OR ".join(["topic LIKE ? OR content LIKE ?" for _ in tokens[:5]])
                params = []
                for t in tokens[:5]:
                    params.extend([f"%{t}%", f"%{t}%"])
                
                sql = f"""
                    SELECT id, session_id, category, topic, content, source_url, created_at
                    FROM research_memories
                    WHERE ({like_clauses})
                """
                if exclude_session_id:
                    sql += " AND session_id != ?"
                    params.append(exclude_session_id)
                sql += " ORDER BY created_at DESC LIMIT ?"
                params.append(limit * 2)

                cursor = await db.execute(sql, params)
                rows = await cursor.fetchall()
                existing_ids = {m.id for m in memories}
                for r in rows:
                    if r[0] not in existing_ids and len(memories) < limit:
                        memories.append(MemoryItem(
                            id=r[0], session_id=r[1], category=r[2], topic=r[3],
                            content=r[4], source_url=r[5], created_at=str(r[6])
                        ))

            # If still empty, return most recent stored items if general query
            if not memories and ("earlier" in query.lower() or "previous" in query.lower() or "remember" in query.lower() or "compare" in query.lower()):
                cursor = await db.execute(
                    """
                    SELECT id, session_id, category, topic, content, source_url, created_at
                    FROM research_memories
                    ORDER BY created_at DESC LIMIT ?
                    """,
                    (limit,)
                )
                rows = await cursor.fetchall()
                for r in rows:
                    memories.append(MemoryItem(
                        id=r[0], session_id=r[1], category=r[2], topic=r[3],
                        content=r[4], source_url=r[5], created_at=str(r[6])
                    ))

        return memories

    @staticmethod
    async def list_all_memories(limit: int = 50) -> List[MemoryItem]:
        async with get_db_connection() as db:
            cursor = await db.execute(
                """
                SELECT id, session_id, category, topic, content, source_url, created_at
                FROM research_memories
                ORDER BY created_at DESC LIMIT ?
                """,
                (limit,)
            )
            rows = await cursor.fetchall()
            return [
                MemoryItem(
                    id=r[0], session_id=r[1], category=r[2], topic=r[3],
                    content=r[4], source_url=r[5], created_at=str(r[6])
                )
                for r in rows
            ]

    @staticmethod
    async def clear_all_memories() -> bool:
        async with get_db_connection() as db:
            await db.execute("DELETE FROM research_memories;")
            await db.execute("DELETE FROM sessions;")
            await db.execute("DELETE FROM entities;")
            try:
                await db.execute("DELETE FROM memories_fts;")
            except Exception:
                pass
            await db.commit()
        return True
