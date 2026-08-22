from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class ResearchStep(BaseModel):
    id: str
    title: str
    description: str
    tool_name: str = "web_search"
    status: str = "pending"  # "pending", "running", "completed", "replanned", "failed"
    replan_note: Optional[str] = None
    output_summary: Optional[str] = None

class ToolExecution(BaseModel):
    step_id: str
    tool_name: str
    query_or_input: str
    output_summary: str
    data: Optional[Dict[str, Any]] = None
    timestamp: str

class Fact(BaseModel):
    statement: str
    source_title: Optional[str] = None
    source_url: Optional[str] = None
    is_inference: bool = False  # False = verified fact, True = agent inference
    confidence: float = 0.85

class ConfidenceCheck(BaseModel):
    score: float = Field(..., ge=0.0, le=1.0, description="Evidence confidence score 0.0-1.0")
    evidence_quality: str = "Medium" # "High", "Medium", "Low", "Insufficient"
    coverage_score: float = 0.8
    missing_aspects: List[str] = []
    needs_replan: bool = False
    replan_reason: Optional[str] = None
    suggested_strategy: Optional[str] = None

class ScoreFactor(BaseModel):
    factor_name: str
    score: int # 0-100
    weight: float # e.g. 0.20
    commentary: str

class OpportunityScore(BaseModel):
    total_score: int # 0-100
    verdict: str # e.g. "Strong Opportunity", "Moderate Opportunity", "High Risk / Caution"
    factors: List[ScoreFactor] = []
    reasoning: str

class SourceCitation(BaseModel):
    title: str
    url: str
    snippet: Optional[str] = None
    relevance_score: Optional[float] = None

class MemoryItem(BaseModel):
    id: str
    session_id: str
    category: str # 'startup_idea', 'competitor', 'pricing_benchmark', 'market_trend', 'user_preference'
    topic: str
    content: str
    source_url: Optional[str] = None
    created_at: str

# --- Ecosystem Intelligence Models ---

class AcceleratorProgram(BaseModel):
    name: str
    type: str # "Accelerator", "Incubator", "Government Grant Program"
    location: str
    funding_equity: str
    focus: str
    application_tip: str
    url: Optional[str] = None

class InvestorProfile(BaseModel):
    name: str
    firm_or_network: str
    stage: str # "Pre-Seed", "Seed", "Angel"
    typical_check: str
    thesis_fit: str
    portfolio_examples: List[str] = []

class MentorProfile(BaseModel):
    domain: str
    ideal_background: str
    key_responsibilities: str
    advisory_equity_benchmark: str

class NetworkingHub(BaseModel):
    name: str
    hub_type: str # "Incubation Campus", "Co-Working & Mixer", "Community Meetup"
    location: str
    key_perk: str

class WellnessProtocol(BaseModel):
    category: str # "Physical Fitness & Gym", "Mental Resilience", "Sleep & Recovery"
    title: str
    actionable_routine: str
    founder_impact: str

class EcosystemIntelligence(BaseModel):
    incubators_and_accelerators: List[AcceleratorProgram] = []
    angel_investors: List[InvestorProfile] = []
    mentor_advisory_strategy: List[MentorProfile] = []
    networking_and_coworking: List[NetworkingHub] = []
    wellness_and_performance: List[WellnessProtocol] = []

class FinalReport(BaseModel):
    executive_summary: str
    opportunity_score: OpportunityScore
    key_findings: List[str]
    market_customer_analysis: Optional[str] = None
    competitor_analysis: Optional[str] = None
    pricing_business_model: Optional[str] = None
    risks_and_challenges: List[str]
    differentiation_and_opportunities: List[str]
    strategic_recommendation: str
    actionable_next_steps: List[str]
    ecosystem_intelligence: Optional[EcosystemIntelligence] = None
    verified_facts: List[Fact] = []
    agent_inferences: List[Fact] = []
    sources: List[SourceCitation] = []
    memory_citations: List[str] = [] # References to previous memory used
