from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from .report import FinalReport, MemoryItem, ResearchStep, ToolExecution

class ResearchRequest(BaseModel):
    question: str = Field(..., min_length=3, description="User business or startup inquiry")
    session_id: Optional[str] = Field(None, description="Session ID for tracking memory continuity")

class StreamEvent(BaseModel):
    event_type: str # 'agent_status', 'plan_created', 'step_start', 'tool_call', 'tool_result', 'confidence_check', 'replan', 'score_generated', 'report_complete', 'error'
    data: Dict[str, Any]
    timestamp: str

class MemoryResponse(BaseModel):
    memories: List[MemoryItem]
    total_count: int

class HealthResponse(BaseModel):
    status: str
    search_provider: str
    llm_provider: str
    database_connected: bool
    version: str = "1.0.0"
