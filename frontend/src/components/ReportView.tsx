import React from 'react';
import { 
  FileText, CheckCircle2, AlertTriangle, Lightbulb, Target, 
  ArrowRightCircle, ShieldCheck, Sparkles, Database 
} from 'lucide-react';
import { FinalReport } from '../types/agent';
import { EcosystemView } from './EcosystemView';

interface ReportViewProps {
  report: FinalReport;
}

export const ReportView: React.FC<ReportViewProps> = ({ report }) => {
  if (!report) return null;

  return (
    <div className="space-y-6">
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

      {/* Startup Ecosystem Blueprint (Accelerators, Angels, Mentors, Networking, Wellness) */}
      {report.ecosystem_intelligence && (
        <EcosystemView ecosystem={report.ecosystem_intelligence} />
      )}

      {/* Memory Citations (if applicable) */}
      {report.memory_citations && report.memory_citations.length > 0 && (
        <div className="bg-purple-950/20 border border-purple-900/40 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center space-x-2 mb-3">
            <Database className="h-4 w-4 text-purple-400" />
            <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider">
              Cross-Session Memory Influences:
            </h3>
          </div>
          <div className="space-y-2">
            {report.memory_citations.map((mem, idx) => (
              <div key={idx} className="text-xs text-purple-200/90 bg-purple-900/20 p-2.5 rounded-lg border border-purple-800/30">
                💾 {mem}
              </div>
            ))}
          </div>
        </div>
      )}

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
              <ArrowRightCircle className="h-4 w-4 text-brand-400" /> Recommended Next Action Steps:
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

      {/* Evidence Attribution: Verified Facts vs Agent Inferences */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 mb-4">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Evidence Attribution & Verification
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Verified Claims */}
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

          {/* Inferences */}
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
  );
};
