import React from 'react';
import { Target, TrendingUp, Clock, DollarSign, HeartHandshake, AlertTriangle, Star } from 'lucide-react';
import { ImpactAssessment } from '../types/agent';

interface ImpactUsefulnessViewProps {
  impact: ImpactAssessment;
}

export const ImpactUsefulnessView: React.FC<ImpactUsefulnessViewProps> = ({ impact }) => {
  if (!impact) return null;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white uppercase tracking-wider">
              Impact & Usefulness Assessment
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Quantified user value, economic utility, time/money saved, and societal benefits
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-emerald-950/30 border border-emerald-500/30 px-3 py-1 rounded-full">
          <Star className="h-3.5 w-3.5 text-emerald-400 fill-emerald-400" />
          <span className="text-xs font-bold text-emerald-300 font-mono">
            {impact.overall_usefulness_rating}
          </span>
        </div>
      </div>

      {/* Metric Cards (Time Saved & Money Saved & Audience Size) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-slate-850 border border-slate-800 flex items-start space-x-3">
          <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              Time Saved
            </span>
            <p className="text-xs font-bold text-white">{impact.time_saved_metric}</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-850 border border-slate-800 flex items-start space-x-3">
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
            <DollarSign className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              Money Saved / User
            </span>
            <p className="text-xs font-bold text-emerald-400">{impact.money_saved_metric}</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-850 border border-slate-800 flex items-start space-x-3">
          <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              Addressable Cohort
            </span>
            <p className="text-xs font-bold text-purple-300">{impact.potential_user_volume}</p>
          </div>
        </div>
      </div>

      {/* Detailed Analysis Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        {/* Left Column: Problem & Frequency */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-850 border border-slate-800">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Core Problem Solved:
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">{impact.problem_solved}</p>
            <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Problem Frequency:</span>
              <span className="font-semibold text-brand-400">{impact.problem_frequency}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-850 border border-slate-800">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Economic Value Created:
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">{impact.economic_value_created}</p>
          </div>
        </div>

        {/* Right Column: Who Benefits & Social Impact */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-850 border border-slate-800">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Primary Beneficiaries:
            </span>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {impact.who_benefits.map((b, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-850 border border-slate-800">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Social Impact & Inclusivity:
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">{impact.social_impact}</p>
          </div>
        </div>
      </div>

      {/* Potential Limitations */}
      {impact.potential_limitations && impact.potential_limitations.length > 0 && (
        <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-900/30 text-xs text-amber-300">
          <span className="font-bold flex items-center gap-1.5 mb-1 text-amber-200">
            <AlertTriangle className="h-4 w-4 text-amber-400" /> Potential Limitations & Bottlenecks:
          </span>
          <ul className="space-y-1 text-slate-300 text-xs">
            {impact.potential_limitations.map((lim, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
