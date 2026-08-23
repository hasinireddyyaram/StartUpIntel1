export interface ResearchStep {
  id: string;
  title: string;
  description: string;
  tool_name: 'web_search' | 'calculator' | 'memory' | string;
  status: 'pending' | 'running' | 'completed' | 'replanned' | 'failed';
  replan_note?: string;
  output_summary?: string;
}

export interface TraceEvent {
  id: string;
  type: 'agent_status' | 'plan_created' | 'step_start' | 'tool_call' | 'tool_result' | 'confidence_check' | 'replan' | 'score_generated' | 'memory_retrieved' | 'report_complete' | 'error';
  title: string;
  details?: string;
  tool?: string;
  confidence?: number;
  data?: any;
  timestamp: string;
}

export interface ScoreFactor {
  factor_name: string;
  score: number;
  weight: number;
  commentary: string;
}

export interface OpportunityScore {
  total_score: number;
  verdict: string;
  factors: ScoreFactor[];
  reasoning: string;
}

export interface Fact {
  statement: string;
  source_title?: string;
  source_url?: string;
  is_inference: boolean;
  confidence: number;
}

export interface SourceCitation {
  title: string;
  url: string;
  snippet?: string;
  relevance_score?: number;
}

export interface MemoryItem {
  id: string;
  session_id: string;
  category: string;
  topic: string;
  content: string;
  source_url?: string;
  created_at: string;
}

// --- Ecosystem Intelligence ---

export interface AcceleratorProgram {
  name: string;
  type: string;
  location: string;
  funding_equity: string;
  focus: string;
  application_tip: string;
  url?: string;
}

export interface InvestorProfile {
  name: string;
  firm_or_network: string;
  stage: string;
  typical_check: string;
  thesis_fit: string;
  portfolio_examples: string[];
}

export interface MentorProfile {
  domain: string;
  ideal_background: string;
  key_responsibilities: string;
  advisory_equity_benchmark: string;
}

export interface NetworkingHub {
  name: string;
  hub_type: string;
  location: string;
  key_perk: string;
}

export interface WellnessProtocol {
  category: string;
  title: string;
  actionable_routine: string;
  founder_impact: string;
}

export interface EcosystemIntelligence {
  incubators_and_accelerators: AcceleratorProgram[];
  angel_investors: InvestorProfile[];
  mentor_advisory_strategy: MentorProfile[];
  networking_and_coworking: NetworkingHub[];
  wellness_and_performance: WellnessProtocol[];
}

// --- Government, Legal & Compliance ---

export interface GovDocument {
  name: string;
  purpose: string;
  requirement_type: string; // "Required", "Recommended", "Conditional", "Needs verification"
  who_needs_it: string;
  timeline: string;
  official_source_name: string;
  official_source_url: string;
}

export interface GovRegistrationItem {
  name: string;
  category: string;
  status: string; // "Required", "Recommended", "Not Applicable", "Check Eligibility"
  why_needed: string;
  approximate_cost: string;
  expected_processing_time: string;
  required_documents: string[];
  official_portal_url: string;
  immediate_necessity: string;
}

export interface GovApprovalLicense {
  name: string;
  reason: string;
  eligibility: string;
  estimated_processing_time: string;
  estimated_government_fee: string;
  status: string; // "Required before launch", "Required after launch", "Required only above threshold", "Potentially applicable", "Not applicable", "Needs verification"
  official_source: string;
  official_url: string;
}

export interface StartupIndiaGuide {
  is_eligible_likely: boolean;
  eligibility_criteria: string[];
  tax_and_funding_benefits: { title: string; benefit: string }[];
  recognition_process_steps: string[];
  required_documents: string[];
  important_limitations: string[];
  official_portal_url: string;
}

export interface WebsitePolicy {
  name: string;
  required_for_this_model: boolean;
  key_clauses_needed: string;
  legal_review_advisory: string;
}

export interface IPCheckAssessment {
  patentability_assessment: string;
  inventive_aspect_analysis: string;
  classification_type: string;
  novelty_and_prior_art_concerns: string;
  trademark_recommendations: string;
  copyright_and_code_ip: string;
  trade_secrets_strategy: string;
  ip_attorney_advisory_note: string;
}

export interface GovernmentLegalHub {
  documents: GovDocument[];
  registrations: GovRegistrationItem[];
  approvals_and_licenses: GovApprovalLicense[];
  startup_india: StartupIndiaGuide;
  policies: WebsitePolicy[];
  ip_check: IPCheckAssessment;
}

// --- Startup Cost Estimator ---

export interface BudgetTier {
  setup_cost: string;
  monthly_burn: string;
  first_year_total: string;
  description: string;
}

export interface CostBreakdownItem {
  category: string;
  estimate_range: string;
  details: string;
}

export interface StartupCostEstimator {
  one_time_setup_cost: string;
  monthly_operating_cost: string;
  estimated_first_year_cost: string;
  minimum_budget: BudgetTier;
  moderate_budget: BudgetTier;
  high_growth_budget: BudgetTier;
  expense_breakdown: CostBreakdownItem[];
  assumptions_used: string[];
  disclaimer: string;
}

// --- Decision Advisor & Readiness Score ---

export interface BuildDecisionAnalysis {
  verdict: string; // "BUILD NOW" | "VALIDATE FIRST" | "BUILD A SMALL MVP" | "WAIT / MONITOR" | "HIGH REGULATORY RISK" | "CROWDED MARKET" | "NEEDS STRONG DIFFERENTIATION"
  verdict_badge_color: string;
  decision_score: number;
  problem_severity_score: number;
  timing_readiness_score: number;
  market_crowdedness: string;
  primary_reasoning_why: string;
  biggest_uncertainty: string;
  what_would_change_recommendation: string;
  critical_validation_tests: string[];
}

export interface ReadinessDimension {
  dimension: string;
  score: number;
  status: string; // "Strong", "Moderate", "Weak"
  commentary: string;
}

export interface StartupReadinessScore {
  overall_score: number;
  readiness_verdict: string;
  dimensions: ReadinessDimension[];
  critical_weaknesses: string[];
}

// --- Existing Solutions & Competition ---

export interface CompetitorEntry {
  name: string;
  category: string;
  what_they_do: string;
  key_differentiation: string;
  url?: string;
}

export interface ExistingSolutionsAnalysis {
  market_saturation: string;
  competitors: CompetitorEntry[];
  possible_differentiation_angles: string[];
  search_disclaimer: string;
}

// --- Impact Assessment ---

export interface ImpactAssessment {
  who_benefits: string[];
  problem_solved: string;
  problem_frequency: string;
  potential_user_volume: string;
  economic_value_created: string;
  social_impact: string;
  time_saved_metric: string;
  money_saved_metric: string;
  overall_usefulness_rating: string;
  potential_limitations: string[];
}

// --- Validation Plan ---

export interface ValidationStep {
  step_number: number;
  step_name: string;
  action_items: string[];
  recommended_experiment: string;
  pass_fail_metric: string;
}

export interface ValidationPlan {
  checklist: ValidationStep[];
  guidance_note: string;
}

// --- Startup Verdict Summary Card ---

export interface StartupVerdictSummary {
  verdict: string;
  opportunity_score: number;
  risk_score: number;
  competition_level: string;
  estimated_startup_cost: string;
  regulatory_complexity: string;
  potential_impact: string;
  ip_consideration: string;
  top_3_reasons: string[];
  top_3_risks: string[];
  next_3_actions: string[];
}

// --- Action Plan ---

export interface ActionPlanItem {
  priority_level: string;
  action: string;
  why_it_matters: string;
  estimated_timeframe: string;
}

export interface PrioritizedActionPlan {
  do_now: ActionPlanItem[];
  do_next: ActionPlanItem[];
  do_later: ActionPlanItem[];
  optional: ActionPlanItem[];
}

// --- Master Report Model ---

export interface FinalReport {
  executive_summary: string;
  opportunity_score: OpportunityScore;
  startup_verdict?: StartupVerdictSummary;
  readiness_score?: StartupReadinessScore;
  build_decision?: BuildDecisionAnalysis;
  existing_solutions?: ExistingSolutionsAnalysis;
  impact_assessment?: ImpactAssessment;
  validation_plan?: ValidationPlan;
  cost_estimator?: StartupCostEstimator;
  government_legal_hub?: GovernmentLegalHub;
  prioritized_action_plan?: PrioritizedActionPlan;
  key_findings: string[];
  market_customer_analysis?: string;
  competitor_analysis?: string;
  pricing_business_model?: string;
  risks_and_challenges: string[];
  differentiation_and_opportunities: string[];
  strategic_recommendation: string;
  actionable_next_steps: string[];
  ecosystem_intelligence?: EcosystemIntelligence;
  verified_facts: Fact[];
  agent_inferences: Fact[];
  sources: SourceCitation[];
  memory_citations: string[];
}

// --- API Request/Response Types ---

export interface AdvisorChatRequest {
  question: string;
  startup_context?: string;
}

export interface AdvisorChatResponse {
  decision: string;
  badge_color: string;
  answer: string;
  why_explanation: string;
  key_considerations: string[];
  suggested_questions: string[];
}
