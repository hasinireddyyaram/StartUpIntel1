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

# --- Government, Legal & Compliance Models ---

class GovDocument(BaseModel):
    name: str
    purpose: str
    requirement_type: str # "Required", "Recommended", "Conditional", "Needs verification"
    who_needs_it: str
    timeline: str # "Pre-Incorporation", "At Launch", "Post-Hiring", "Annual Compliance"
    official_source_name: str
    official_source_url: str

class GovRegistrationItem(BaseModel):
    name: str
    category: str # "Company Entity", "Taxation", "MSME Support", "Labor & Workplace", "Startup Recognition", "Sector Specific"
    status: str # "Required", "Recommended", "Not Applicable", "Check Eligibility"
    why_needed: str
    approximate_cost: str
    expected_processing_time: str
    required_documents: List[str] = []
    official_portal_url: str
    immediate_necessity: str

class GovApprovalLicense(BaseModel):
    name: str
    reason: str
    eligibility: str
    estimated_processing_time: str
    estimated_government_fee: str
    status: str # "Required before launch", "Required after launch", "Required only above threshold", "Potentially applicable", "Not applicable", "Needs verification"
    official_source: str
    official_url: str

class StartupIndiaGuide(BaseModel):
    is_eligible_likely: bool = True
    eligibility_criteria: List[str] = []
    tax_and_funding_benefits: List[Dict[str, str]] = []
    recognition_process_steps: List[str] = []
    required_documents: List[str] = []
    important_limitations: List[str] = []
    official_portal_url: str = "https://www.startupindia.gov.in"

class WebsitePolicy(BaseModel):
    name: str
    required_for_this_model: bool = True
    key_clauses_needed: str
    legal_review_advisory: str

class IPCheckAssessment(BaseModel):
    patentability_assessment: str # "Potentially relevant", "Likely not enough technical novelty", "Software Section 3(k) Exception", "Requires professional patent search/legal review"
    inventive_aspect_analysis: str
    classification_type: str # "Business Idea", "Software Concept", "Process", "Hardware Product", "Technical Invention"
    novelty_and_prior_art_concerns: str
    trademark_recommendations: str
    copyright_and_code_ip: str
    trade_secrets_strategy: str
    ip_attorney_advisory_note: str

# --- Startup Cost Estimator ---

class BudgetTier(BaseModel):
    setup_cost: str
    monthly_burn: str
    first_year_total: str
    description: str

class CostBreakdownItem(BaseModel):
    category: str
    estimate_range: str
    details: str

class StartupCostEstimator(BaseModel):
    one_time_setup_cost: str
    monthly_operating_cost: str
    estimated_first_year_cost: str
    minimum_budget: BudgetTier
    moderate_budget: BudgetTier
    high_growth_budget: BudgetTier
    expense_breakdown: List[CostBreakdownItem] = []
    assumptions_used: List[str] = []
    disclaimer: str = "All figures are analytical estimates based on Indian tech and commerce benchmarks. Actual costs vary by vendor and scale."

# --- "Should I Build This Now?" AI Decision & Readiness Score ---

class BuildDecisionAnalysis(BaseModel):
    verdict: str # "BUILD NOW" | "BUILD AFTER VALIDATION" | "IMPROVE THE IDEA" | "WAIT" | "DO NOT BUILD YET"
    verdict_badge_color: str
    decision_score: int # 0-100
    problem_severity_score: int # 1-10
    timing_readiness_score: int # 1-10
    market_crowdedness: str
    primary_reasoning_why: str
    biggest_uncertainty: str
    what_would_change_recommendation: str
    critical_validation_tests: List[str] = []

class ReadinessDimension(BaseModel):
    dimension: str
    score: int # 0-100
    status: str # "Strong", "Moderate", "Weak"
    commentary: str

class StartupReadinessScore(BaseModel):
    overall_score: int # 0-100
    readiness_verdict: str
    dimensions: List[ReadinessDimension] = []
    critical_weaknesses: List[str] = []

# --- Existing Solutions / Competition ("Already Exists?") ---

class CompetitorEntry(BaseModel):
    name: str
    category: str # "Exact match", "Similar solution", "Adjacent competitor", "Indirect alternative"
    what_they_do: str
    key_differentiation: str
    url: Optional[str] = None

class ExistingSolutionsAnalysis(BaseModel):
    market_saturation: str # "Low", "Moderate", "High", "Fiercely Crowded"
    competitors: List[CompetitorEntry] = []
    possible_differentiation_angles: List[str] = []
    search_disclaimer: str = "Based on web intelligence. Stealth startups and offline local offerings may also exist."

# --- Impact & Usefulness Section ---

class ImpactAssessment(BaseModel):
    who_benefits: List[str] = []
    problem_solved: str
    problem_frequency: str # "Daily", "Weekly Exam Sprints", "Monthly", "Occasional"
    potential_user_volume: str
    economic_value_created: str
    social_impact: str
    time_saved_metric: str
    money_saved_metric: str
    overall_usefulness_rating: str
    potential_limitations: List[str] = []

# --- Validation Plan ("Before You Build") ---

class ValidationStep(BaseModel):
    step_number: int
    step_name: str
    action_items: List[str] = []
    recommended_experiment: str
    pass_fail_metric: str

class ValidationPlan(BaseModel):
    checklist: List[ValidationStep] = []
    guidance_note: str = "Complete steps 1–5 before committing heavy engineering budget or paid advertising."

# --- Final Startup Recommendation ("STARTUP VERDICT") Summary Card ---

class StartupVerdictSummary(BaseModel):
    verdict: str # "BUILD NOW", "BUILD AFTER VALIDATION", "IMPROVE THE IDEA", "WAIT", "DO NOT BUILD YET"
    opportunity_score: int # 0-100
    risk_score: int # 0-100
    competition_level: str
    estimated_startup_cost: str
    regulatory_complexity: str
    potential_impact: str
    ip_consideration: str
    top_3_reasons: List[str] = []
    top_3_risks: List[str] = []
    next_3_actions: List[str] = []

# --- Prioritized Action Plan ---

class ActionPlanItem(BaseModel):
    priority_level: str # "DO NOW", "DO NEXT", "DO LATER", "OPTIONAL"
    action: str
    why_it_matters: str
    estimated_timeframe: str

class PrioritizedActionPlan(BaseModel):
    do_now: List[ActionPlanItem] = []
    do_next: List[ActionPlanItem] = []
    do_later: List[ActionPlanItem] = []
    optional: List[ActionPlanItem] = []

class GovernmentLegalHub(BaseModel):
    documents: List[GovDocument] = []
    registrations: List[GovRegistrationItem] = []
    approvals_and_licenses: List[GovApprovalLicense] = []
    startup_india: StartupIndiaGuide
    policies: List[WebsitePolicy] = []
    ip_check: IPCheckAssessment

# --- Final Master Report ---

class FinalReport(BaseModel):
    executive_summary: str
    opportunity_score: OpportunityScore
    startup_verdict: Optional[StartupVerdictSummary] = None
    readiness_score: Optional[StartupReadinessScore] = None
    build_decision: Optional[BuildDecisionAnalysis] = None
    existing_solutions: Optional[ExistingSolutionsAnalysis] = None
    impact_assessment: Optional[ImpactAssessment] = None
    validation_plan: Optional[ValidationPlan] = None
    cost_estimator: Optional[StartupCostEstimator] = None
    government_legal_hub: Optional[GovernmentLegalHub] = None
    prioritized_action_plan: Optional[PrioritizedActionPlan] = None
    key_findings: List[str] = []
    market_customer_analysis: Optional[str] = None
    competitor_analysis: Optional[str] = None
    pricing_business_model: Optional[str] = None
    risks_and_challenges: List[str] = []
    differentiation_and_opportunities: List[str] = []
    strategic_recommendation: str
    actionable_next_steps: List[str] = []
    ecosystem_intelligence: Optional[EcosystemIntelligence] = None
    verified_facts: List[Fact] = []
    agent_inferences: List[Fact] = []
    sources: List[SourceCitation] = []
    memory_citations: List[str] = []
