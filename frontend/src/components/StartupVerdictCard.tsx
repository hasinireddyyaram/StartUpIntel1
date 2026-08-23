import React from 'react';
import { Award, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Zap, TrendingUp, HelpCircle } from 'lucide-react';
import { StartupVerdictSummary } from '../types/agent';

interface StartupVerdictCardProps {
  verdict: StartupVerdictSummary;
}

export const StartupVerdictCard: React.FC<StartupVerdictCardProps> = ({ verdict }) => {
  if (!verdict) return null;

  const getVerdictStyle = (v: string) => {
    switch (v) {
      case 'BUILD NOW':
        return 'bg-emerald-500 text-slate-950 shadow-emerald-500/20';
      case 'VALIDATE FIRST':
      case 'BUILD AFTER VALIDATION':
        return 'bg-amber-400 text-slate-950 shadow-amber-500/20';
      case 'PIVOT':
      case 'HIGH COMPETITION':
        return 'bg-purple-400 text-slate-950 shadow-purple-500/20';
      default:
        return 'bg-rose-500 text-white shadow-rose-500/20';
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 border-2 border-brand-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden mb-6">
      {/* Background Accent Glow */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Verdict Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-400 font-mono block mb-1">
            EXECUTIVE DECISION SYNTHESIS
          </span>
          <div className="flex items-center space-x-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              STARTUP VERDICT:
            </h2>
            <span
              className={`px-4 py-1.5 rounded-xl font-extrabold text-sm sm:text-base tracking-wider uppercase shadow-lg ${getVerdictStyle(
                verdict.verdict
              )}`}
            >
              {verdict.verdict}
            </span>
          </div>
        </div>

        {/* Opportunity vs Risk Dual Gauge */}
        <div className="flex items-center space-x-4">
          <div className="flex flex-col items-center bg-slate-950/80 border border-slate-800 px-4 py-2.5 rounded-xl">
            <span className="text-xs font-semibold text-slate-400">Opportunity</span>
            <span className="text-xl font-mono font-extrabold text-emerald-400">
              {verdict.opportunity_score}/100
            </span>
          </div>

          <div className="flex flex-col items-center bg-slate-950/80 border border-slate-800 px-4 py-2.5 rounded-xl">
            <span className="text-xs font-semibold text-slate-400">Risk Score</span>
            <span className="text-xl font-mono font-extrabold text-rose-400">
              {verdict.risk_score}/100
            </span>
          </div>
        </div>
      </div>

      {/* Quick Dimension Stat Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 py-5 border-b border-slate-800">
        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
            Competition Level
          </span>
          <span className="text-xs font-semibold text-white">{verdict.competition_level}</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
            Estimated Setup & Burn
          </span>
          <span className="text-xs font-semibold text-brand-400">{verdict.estimated_startup_cost}</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
            Regulatory Complexity
          </span>
          <span className="text-xs font-semibold text-white">{verdict.regulatory_complexity}</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
            Potential Impact
          </span>
          <span className="text-xs font-semibold text-emerald-400">{verdict.potential_impact}</span>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 col-span-2 sm:col-span-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
            IP / Defensibility
          </span>
          <span className="text-xs font-semibold text-purple-300">{verdict.ip_consideration}</span>
        </div>
      </div>

      {/* 3 Pillars Grid: Top 3 Reasons / Top 3 Risks / Next 3 Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-5">
        {/* Top 3 Reasons */}
        <div className="p-4 rounded-xl bg-emerald-950/10 border border-emerald-900/30">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4" /> Top 3 Reasons to Build:
          </h4>
          <ul className="space-y-2 text-xs text-slate-200">
            {verdict.top_3_reasons?.map((reason, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-emerald-400 font-bold shrink-0">✓</span>
                <span className="leading-snug">{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Top 3 Risks */}
        <div className="p-4 rounded-xl bg-rose-950/10 border border-rose-900/30">
          <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-3 flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4" /> Top 3 Critical Risks:
          </h4>
          <ul className="space-y-2 text-xs text-slate-200">
            {verdict.top_3_risks?.map((risk, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-rose-400 font-bold shrink-0">!</span>
                <span className="leading-snug">{risk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Next 3 Actions */}
        <div className="p-4 rounded-xl bg-blue-950/10 border border-blue-900/30">
          <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3 flex items-center gap-1.5">
            <Zap className="h-4 w-4" /> Next 3 High-Impact Actions:
          </h4>
          <ul className="space-y-2 text-xs text-slate-200">
            {verdict.next_3_actions?.map((act, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-blue-400 font-bold shrink-0">→</span>
                <span className="leading-snug">{act}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
