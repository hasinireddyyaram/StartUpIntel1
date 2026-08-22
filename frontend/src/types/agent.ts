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

export interface FinalReport {
  executive_summary: string;
  opportunity_score: OpportunityScore;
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
