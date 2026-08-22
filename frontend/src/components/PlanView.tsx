import React from 'react';
import { CheckCircle2, Clock, Loader2, RefreshCw, Globe, Calculator, Database, Compass } from 'lucide-react';
import { ResearchStep } from '../types/agent';

interface PlanViewProps {
  plan: ResearchStep[];
  understanding: string;
}

export const PlanView: React.FC<PlanViewProps> = ({ plan, understanding }) => {
  if (!plan || plan.length === 0) {
    return null;
  }

  const getToolIcon = (toolName: string) => {
    switch (toolName) {
      case 'calculator':
        return <Calculator className="h-3.5 w-3.5 text-blue-400" />;
      case 'memory':
        return <Database className="h-3.5 w-3.5 text-purple-400" />;
      default:
        return <Globe className="h-3.5 w-3.5 text-emerald-400" />;
    }
  };

  const getStatusBadge = (step: ResearchStep) => {
    switch (step.status) {
      case 'running':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-500/20 text-brand-400 border border-brand-500/40 animate-pulse">
            <Loader2 className="h-3 w-3 animate-spin" />
            <span>Executing</span>
          </span>
        );
      case 'replanned':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">
            <RefreshCw className="h-3 w-3" />
            <span>Re-planned</span>
          </span>
        );
      case 'completed':
        return (
          <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-800">
            <CheckCircle2 className="h-3 w-3 text-emerald-400" />
            <span>Complete</span>
          </span>
        );
      default:
        return (
          <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700">
            <Clock className="h-3 w-3" />
            <span>Pending</span>
          </span>
        );
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <Compass className="h-5 w-5 text-brand-400" />
          <h2 className="text-sm font-bold tracking-wider uppercase text-slate-200">
            Dynamic Research Plan ({plan.length} Steps)
          </h2>
        </div>
        <span className="text-xs text-slate-400 font-mono">Autonomously Generated</span>
      </div>

      {understanding && (
        <div className="mb-4 p-3 rounded-xl bg-slate-850 border border-slate-800 text-xs text-slate-300 leading-relaxed">
          <strong className="text-brand-400 uppercase tracking-wider text-[11px] block mb-1">
            🧠 Agent Goal Understanding:
          </strong>
          {understanding}
        </div>
      )}

      {/* Step List */}
      <div className="space-y-3">
        {plan.map((step, idx) => (
          <div
            key={step.id}
            className={`p-3.5 rounded-xl border transition-all duration-200 ${
              step.status === 'running'
                ? 'bg-slate-800/90 border-brand-500/50 shadow-md shadow-brand-500/5'
                : step.status === 'completed'
                ? 'bg-slate-900/50 border-slate-800/80 opacity-95'
                : 'bg-slate-900/30 border-slate-800/40 opacity-70'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start space-x-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-slate-800 text-xs font-bold font-mono text-slate-300 shrink-0">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Re-plan Note */}
                  {step.replan_note && (
                    <div className="mt-2 text-xs text-amber-300 bg-amber-950/40 border border-amber-800/50 rounded-lg p-2 flex items-start gap-1.5">
                      <RefreshCw className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>{step.replan_note}</span>
                    </div>
                  )}

                  {/* Step output summary */}
                  {step.output_summary && step.status === 'completed' && (
                    <div className="mt-2 text-xs text-emerald-400/90 bg-emerald-950/30 border border-emerald-900/40 rounded-lg px-2.5 py-1 font-mono">
                      ✓ {step.output_summary}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end space-y-1.5 shrink-0">
                {getStatusBadge(step)}
                <span className="flex items-center space-x-1 text-[11px] text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-md border border-slate-700/60">
                  {getToolIcon(step.tool_name)}
                  <span className="capitalize">{step.tool_name.replace('_', ' ')}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
