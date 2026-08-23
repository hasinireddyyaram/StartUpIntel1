import React from 'react';
import { CheckCircle2, FlaskConical, Target, Award, Info, ArrowRight } from 'lucide-react';
import { ValidationPlan } from '../types/agent';

interface ValidationPlanViewProps {
  plan: ValidationPlan;
}

export const ValidationPlanView: React.FC<ValidationPlanViewProps> = ({ plan }) => {
  if (!plan) return null;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <FlaskConical className="h-5 w-5 text-purple-400" />
            <h2 className="text-base font-bold text-white uppercase tracking-wider">
              "Before You Build" Validation Roadmap
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Sequential, empirical milestones to de-risk demand, customer willingness to pay, and product-market fit
          </p>
        </div>

        <div className="text-xs text-brand-400 font-mono font-semibold bg-brand-950/30 border border-brand-500/30 px-3 py-1 rounded-full">
          {plan.checklist?.length || 0} Empirical Milestones
        </div>
      </div>

      {/* Guidance Note */}
      {plan.guidance_note && (
        <div className="mb-6 p-3.5 rounded-xl bg-purple-950/20 border border-purple-900/30 text-xs text-purple-200 flex items-start gap-2">
          <Info className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
          <span>{plan.guidance_note}</span>
        </div>
      )}

      {/* Validation Checklist Steps */}
      <div className="space-y-4">
        {plan.checklist?.map((step, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-start justify-between gap-4"
          >
            {/* Left: Step Header & Action Items */}
            <div className="space-y-2 flex-1">
              <div className="flex items-center space-x-3">
                <span className="w-6 h-6 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/40 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                  {step.step_number}
                </span>
                <h3 className="text-sm font-bold text-white">{step.step_name}</h3>
              </div>

              <ul className="space-y-1.5 text-xs text-slate-300 pl-9">
                {step.action_items?.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start space-x-2">
                    <span className="text-slate-500 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Experiment & Pass/Fail Metric */}
            <div className="md:w-[42%] space-y-2 bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 block mb-0.5 flex items-center gap-1">
                  <FlaskConical className="h-3 w-3" /> Recommended Experiment:
                </span>
                <p className="text-slate-300">{step.recommended_experiment}</p>
              </div>

              <div className="pt-2 border-t border-slate-800/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-0.5 flex items-center gap-1">
                  <Target className="h-3 w-3" /> Pass / Fail Metric:
                </span>
                <p className="text-slate-300 font-mono text-[11px]">{step.pass_fail_metric}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
