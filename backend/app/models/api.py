from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from .report import FinalReport, MemoryItem, ResearchStep, ToolExecution, StartupCostEstimator, BuildDecisionAnalysis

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
    version: str = "1.1.0"

class AdvisorChatRequest(BaseModel):
    question: str = Field(..., min_length=2)
    startup_context: Optional[str] = None
    session_id: Optional[str] = None

class AdvisorChatResponse(BaseModel):
    decision: str # "BUILD NOW", "VALIDATE FIRST", etc.
    badge_color: str
    answer: str
    why_explanation: str
    key_considerations: List[str] = []
    suggested_questions: List[str] = []

class CostEstimatorCalculateRequest(BaseModel):
    industry: str = "tech_edtech"
    business_type: str = "saas_platform" # "saas_platform", "d2c_ecommerce", "marketplace", "services"
    location: str = "Hyderabad (Tier 1/2 Hub)"
    founders_count: int = 2
    employees_count: int = 3
    office_type: str = "coworking" # "home_remote", "coworking", "dedicated_office"
    tech_stack_tier: str = "mvp_ai_cloud" # "nocode_lowcost", "mvp_ai_cloud", "custom_scale"
    monthly_marketing_budget: int = 35000
