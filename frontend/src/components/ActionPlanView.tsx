import React from 'react';
import { CheckCircle2, Clock, Zap, ArrowRight, CheckSquare, Calendar } from 'lucide-react';
import { PrioritizedActionPlan } from '../types/agent';

interface ActionPlanViewProps {
  plan: PrioritizedActionPlan;
}

export const ActionPlanView: React.FC<ActionPlanViewProps> = ({ plan }) => {
  if (!plan) return null;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
      {/* Header */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-4 mb-6">
        <Zap className="h-5 w-5 text-amber-400" />
        <div>
          <h2 className="text-base font-bold text-white uppercase tracking-wider">
            Prioritized Founder Action Plan
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Sequential roadmap: Immediate validation, company incorporation, regulatory filings, and expansion
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* DO NOW */}
        {plan.do_now && plan.do_now.length > 0 && (
          <div className="p-4 rounded-xl bg-rose-950/10 border border-rose-900/30">
            <div className="flex items-center justify-between mb-3 border-b border-rose-900/30 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                DO NOW (Immediate Validation)
              </span>
              <span className="text-[10px] font-mono text-rose-300 font-semibold">Priority 1</span>
            </div>

            <div className="space-y-3">
              {plan.do_now.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="font-bold text-white leading-snug">{item.action}</h4>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0 flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-500" /> {item.estimated_timeframe}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                    <strong className="text-slate-300">Why it matters:</strong> {item.why_it_matters}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DO NEXT */}
        {plan.do_next && plan.do_next.length > 0 && (
          <div className="p-4 rounded-xl bg-amber-950/10 border border-amber-900/30">
            <div className="flex items-center justify-between mb-3 border-b border-amber-900/30 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                DO NEXT (Legal & Foundation)
              </span>
              <span className="text-[10px] font-mono text-amber-300 font-semibold">Priority 2</span>
            </div>

            <div className="space-y-3">
              {plan.do_next.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="font-bold text-white leading-snug">{item.action}</h4>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0 flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-500" /> {item.estimated_timeframe}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                    <strong className="text-slate-300">Why it matters:</strong> {item.why_it_matters}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DO LATER */}
        {plan.do_later && plan.do_later.length > 0 && (
          <div className="p-4 rounded-xl bg-blue-950/10 border border-blue-900/30">
            <div className="flex items-center justify-between mb-3 border-b border-blue-900/30 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                DO LATER (Acceleration & Scale)
              </span>
              <span className="text-[10px] font-mono text-blue-300 font-semibold">Priority 3</span>
            </div>

            <div className="space-y-3">
              {plan.do_later.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="font-bold text-white leading-snug">{item.action}</h4>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0 flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-500" /> {item.estimated_timeframe}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                    <strong className="text-slate-300">Why it matters:</strong> {item.why_it_matters}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* OPTIONAL */}
        {plan.optional && plan.optional.length > 0 && (
          <div className="p-4 rounded-xl bg-purple-950/10 border border-purple-900/30">
            <div className="flex items-center justify-between mb-3 border-b border-purple-900/30 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                OPTIONAL / STRATEGIC
              </span>
              <span className="text-[10px] font-mono text-purple-300 font-semibold">Growth Wedge</span>
            </div>

            <div className="space-y-3">
              {plan.optional.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="font-bold text-white leading-snug">{item.action}</h4>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0 flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-500" /> {item.estimated_timeframe}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                    <strong className="text-slate-300">Why it matters:</strong> {item.why_it_matters}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
