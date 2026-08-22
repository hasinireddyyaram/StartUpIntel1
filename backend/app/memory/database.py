import os
import aiosqlite
from pathlib import Path
from ..config import settings

def get_db_connection() -> aiosqlite.Connection:
    db_path = Path(settings.DATABASE_PATH)
    db_path.parent.mkdir(parents=True, exist_ok=True)
    return aiosqlite.connect(str(db_path))

async def init_db():
    db_path = Path(settings.DATABASE_PATH)
    db_path.parent.mkdir(parents=True, exist_ok=True)
    
    async with get_db_connection() as db:
        await db.execute("PRAGMA foreign_keys = ON;")
        
        # Sessions Table
        await db.execute("""
            CREATE TABLE IF NOT EXISTS sessions (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                user_goal TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        """)
        
        # Research Memories Table
        await db.execute("""
            CREATE TABLE IF NOT EXISTS research_memories (
                id TEXT PRIMARY KEY,
                session_id TEXT NOT NULL,
                category TEXT NOT NULL,
                topic TEXT NOT NULL,
                content TEXT NOT NULL,
                source_url TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY(session_id) REFERENCES sessions(id) ON DELETE CASCADE
            );
        """)
        
        # Entities Table (Competitors, Sectors, Geographies)
        await db.execute("""
            CREATE TABLE IF NOT EXISTS entities (
                name TEXT PRIMARY KEY,
                entity_type TEXT NOT NULL,
                details_json TEXT,
                last_observed TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        """)

        # FTS5 Virtual Table
        try:
            await db.execute("""
                CREATE VIRTUAL TABLE IF NOT EXISTS memories_fts USING fts5(
                    topic,
                    content,
                    category,
                    content='research_memories',
                    content_rowid='rowid'
                );
            """)
            await db.execute("""
                CREATE TRIGGER IF NOT EXISTS memories_ai AFTER INSERT ON research_memories BEGIN
                    INSERT INTO memories_fts(rowid, topic, content, category) 
                    VALUES (new.rowid, new.topic, new.content, new.category);
                END;
            """)
            await db.execute("""
                CREATE TRIGGER IF NOT EXISTS memories_ad AFTER DELETE ON research_memories BEGIN
                    INSERT INTO memories_fts(memories_fts, rowid, topic, content, category) 
                    VALUES('delete', old.rowid, old.topic, old.content, old.category);
                END;
            """)
        except Exception as e:
            print(f"[DB Warning] FTS5 initialization note: {e}")

        await db.commit()
