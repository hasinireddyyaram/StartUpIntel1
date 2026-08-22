from typing import TypedDict, List, Dict, Any, Optional
from ..models.report import ResearchStep, ToolExecution, Fact, ConfidenceCheck, OpportunityScore, FinalReport, MemoryItem

class AgentState(TypedDict):
    session_id: str
    user_question: str
    understanding: str
    retrieved_memories: List[MemoryItem]
    research_plan: List[ResearchStep]
    current_step_idx: int
    tool_history: List[ToolExecution]
    collected_facts: List[Fact]
    raw_observations: List[Dict[str, Any]]
    confidence_history: List[ConfidenceCheck]
    replan_count: int
    replan_logs: List[Dict[str, Any]]
    opportunity_score: Optional[OpportunityScore]
    final_report: Optional[FinalReport]
    status: str
