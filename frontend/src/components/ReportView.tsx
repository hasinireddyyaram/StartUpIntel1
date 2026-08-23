import React, { useState } from 'react';
import { 
  FileText, CheckCircle2, AlertTriangle, Lightbulb, Target, 
  ArrowRightCircle, ShieldCheck, Sparkles, Database, Scale, 
  Calculator, Users, TrendingUp, FlaskConical, Zap, Layers 
} from 'lucide-react';
import { FinalReport } from '../types/agent';
import { EcosystemView } from './EcosystemView';
import { GovernmentLegalView } from './GovernmentLegalView';
import { CostEstimatorView } from './CostEstimatorView';
import { AdvisorChatView } from './AdvisorChatView';
import { ReadinessScoreCard } from './ReadinessScoreCard';
import { CompetitorAnalysisView } from './CompetitorAnalysisView';
import { ImpactUsefulnessView } from './ImpactUsefulnessView';
import { ValidationPlanView } from './ValidationPlanView';
import { StartupVerdictCard } from './StartupVerdictCard';
import { ActionPlanView } from './ActionPlanView';

interface ReportViewProps {
  report: FinalReport;
}

export const ReportView: React.FC<ReportViewProps> = ({ report }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'decision' | 'legal_compliance' | 'cost_estimator' | 'competition_impact' | 'validation_plan' | 'ecosystem'>('overview');

  if (!report) return null;

  return (
    <div className="space-y-6">
      {/* 1. Top Executive STARTUP VERDICT Summary Card */}
      {report.startup_verdict && (
        <StartupVerdictCard verdict={report.startup_verdict} />
      )}

      {/* 2. Interactive Section Navigation Tabs */}
      <div className="flex items-center bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 shadow-xl overflow-x-auto gap-1 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'overview'
              ? 'bg-brand-500 text-slate-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>Report Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('decision')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'decision'
              ? 'bg-brand-500 text-slate-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>Decision Advisor & Readiness</span>
        </button>

        <button
          onClick={() => setActiveTab('legal_compliance')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'legal_compliance'
              ? 'bg-brand-500 text-slate-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Scale className="h-4 w-4" />
          <span>Government & Legal Hub</span>
        </button>

        <button
          onClick={() => setActiveTab('cost_estimator')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'cost_estimator'
              ? 'bg-brand-500 text-slate-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calculator className="h-4 w-4" />
          <span>Startup Cost Estimator</span>
        </button>

        <button
          onClick={() => setActiveTab('competition_impact')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'competition_impact'
              ? 'bg-brand-500 text-slate-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>Competition & Impact</span>
        </button>

        <button
          onClick={() => setActiveTab('validation_plan')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'validation_plan'
              ? 'bg-brand-500 text-slate-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <FlaskConical className="h-4 w-4" />
          <span>Validation Roadmap</span>
        </button>

        <button
          onClick={() => setActiveTab('ecosystem')}
          className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'ecosystem'
              ? 'bg-brand-500 text-slate-950 font-bold shadow-md'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>Growth Ecosystem</span>
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Executive Summary */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-4">
              <FileText className="h-5 w-5 text-brand-400" />
              <h2 className="text-base font-bold text-white uppercase tracking-wider">
                Executive Summary
              </h2>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">
              {report.executive_summary}
            </p>
          </div>

          {/* Key Findings */}
          {report.key_findings && report.key_findings.length > 0 && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-4">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                <h2 className="text-base font-bold text-white uppercase tracking-wider">
                  Key Market Findings
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {report.key_findings.map((finding, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-850 border border-slate-800/80 text-xs text-slate-300 leading-relaxed flex items-start space-x-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0 mt-1.5" />
                    <span dangerouslySetInnerHTML={{ __html: finding }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Deep-Dive Categories (Market, Competitors, Pricing) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {report.market_customer_analysis && (
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-2 mb-3 flex items-center gap-1.5">
                  <Target className="h-4 w-4 text-emerald-400" /> Market & Demand
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-line">
                  {report.market_customer_analysis}
                </p>
              </div>
            )}

            {report.competitor_analysis && (
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-2 mb-3 flex items-center gap-1.5">
                  <Target className="h-4 w-4 text-blue-400" /> Competitor Landscape
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-line">
                  {report.competitor_analysis}
                </p>
              </div>
            )}

            {report.pricing_business_model && (
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-2 mb-3 flex items-center gap-1.5">
                  <Target className="h-4 w-4 text-amber-400" /> Unit Economics & Pricing
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-line">
                  {report.pricing_business_model}
                </p>
              </div>
            )}
          </div>

          {/* Risks vs Opportunities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Risks */}
            <div className="bg-rose-950/10 border border-rose-900/30 rounded-2xl p-5 shadow-lg">
              <div className="flex items-center space-x-2 border-b border-rose-900/30 pb-3 mb-3">
                <AlertTriangle className="h-4 w-4 text-rose-400" />
                <h3 className="text-xs font-bold text-rose-300 uppercase tracking-wider">
                  Critical Risks & Roadblocks
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {report.risks_and_challenges.map((risk, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-rose-400 shrink-0 font-bold">•</span>
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Opportunities & Differentiation */}
            <div className="bg-brand-950/10 border border-brand-900/30 rounded-2xl p-5 shadow-lg">
              <div className="flex items-center space-x-2 border-b border-brand-900/30 pb-3 mb-3">
                <Lightbulb className="h-4 w-4 text-brand-400" />
                <h3 className="text-xs font-bold text-brand-300 uppercase tracking-wider">
                  Differentiation & Strategic Moats
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {report.differentiation_and_opportunities.map((opp, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-brand-400 shrink-0 font-bold">•</span>
                    <span>{opp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Strategic Recommendation */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-850 border-2 border-brand-500/40 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center space-x-2 pb-3 mb-3 border-b border-slate-800">
              <Sparkles className="h-5 w-5 text-brand-400" />
              <h2 className="text-base font-bold text-white uppercase tracking-wider">
                Strategic Recommendation
              </h2>
            </div>
            <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-line">
              {report.strategic_recommendation}
            </p>

            {/* Actionable Next Steps */}
            {report.actionable_next_steps && report.actionable_next_steps.length > 0 && (
              <div className="mt-5 pt-4 border-t border-slate-800/80">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <ArrowRightCircle className="h-4 w-4 text-brand-400" /> Recommended Immediate Steps:
                </h4>
                <div className="space-y-2">
                  {report.actionable_next_steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-3 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300"
                    >
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-500/20 text-brand-400 font-bold font-mono text-[10px] shrink-0">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Prioritized Action Plan */}
          {report.prioritized_action_plan && (
            <ActionPlanView plan={report.prioritized_action_plan} />
          )}

          {/* Evidence Attribution: Verified Facts vs Agent Inferences */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-4">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Evidence Attribution & Verification
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400 block mb-2">
                  ✓ Verified Primary Evidence:
                </span>
                <div className="space-y-2">
                  {report.verified_facts.slice(0, 4).map((f, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-850 border border-slate-800 text-[11px] text-slate-300">
                      <p>{f.statement}</p>
                      <span className="text-[10px] text-emerald-400/80 font-mono block mt-1">
                        Source: {f.source_title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-400 block mb-2">
                  ⚡ Agent Analytical Inferences:
                </span>
                <div className="space-y-2">
                  {report.agent_inferences.map((f, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-850 border border-slate-800 text-[11px] text-slate-300">
                      <p>{f.statement}</p>
                      <span className="text-[10px] text-sky-400/80 font-mono block mt-1">
                        Model: {f.source_title} (Confidence {(f.confidence * 100).toFixed(0)}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DECISION ADVISOR & READINESS SCORE */}
      {activeTab === 'decision' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {report.readiness_score && (
            <ReadinessScoreCard score={report.readiness_score} />
          )}

          <AdvisorChatView
            initialDecision={report.build_decision}
            startupContext={report.executive_summary}
          />
        </div>
      )}

      {/* TAB 3: GOVERNMENT & LEGAL HUB */}
      {activeTab === 'legal_compliance' && report.government_legal_hub && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <GovernmentLegalView hub={report.government_legal_hub} />
        </div>
      )}

      {/* TAB 4: STARTUP COST ESTIMATOR */}
      {activeTab === 'cost_estimator' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <CostEstimatorView initialEstimator={report.cost_estimator} />
        </div>
      )}

      {/* TAB 5: COMPETITION & IMPACT */}
      {activeTab === 'competition_impact' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {report.existing_solutions && (
            <CompetitorAnalysisView analysis={report.existing_solutions} />
          )}

          {report.impact_assessment && (
            <ImpactUsefulnessView impact={report.impact_assessment} />
          )}
        </div>
      )}

      {/* TAB 6: VALIDATION ROADMAP */}
      {activeTab === 'validation_plan' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {report.validation_plan && (
            <ValidationPlanView plan={report.validation_plan} />
          )}

          {report.prioritized_action_plan && (
            <ActionPlanView plan={report.prioritized_action_plan} />
          )}
        </div>
      )}

      {/* TAB 7: GROWTH ECOSYSTEM */}
      {activeTab === 'ecosystem' && report.ecosystem_intelligence && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <EcosystemView ecosystem={report.ecosystem_intelligence} />
        </div>
      )}
    </div>
  );
};
