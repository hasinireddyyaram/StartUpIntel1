import React from 'react';
import { Award, TrendingUp, Info } from 'lucide-react';
import { OpportunityScore } from '../types/agent';

interface OpportunityScoreCardProps {
  score: OpportunityScore;
}

export const OpportunityScoreCard: React.FC<OpportunityScoreCardProps> = ({ score }) => {
  if (!score) return null;

  const getScoreColor = (val: number) => {
    if (val >= 80) return 'text-emerald-400 border-emerald-500/50 bg-emerald-950/30';
    if (val >= 60) return 'text-amber-400 border-amber-500/50 bg-amber-950/30';
    return 'text-rose-400 border-rose-500/50 bg-rose-950/30';
  };

  const getScoreBadgeBg = (val: number) => {
    if (val >= 80) return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
    if (val >= 60) return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
    return 'bg-rose-500/10 text-rose-300 border-rose-500/30';
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div className="flex items-center space-x-5">
          {/* Main Score Radial / Box */}
          <div
            className={`flex flex-col items-center justify-center w-24 h-24 rounded-2xl border-2 shadow-inner shrink-0 ${getScoreColor(
              score.total_score
            )}`}
          >
            <span className="text-3xl font-extrabold font-mono tracking-tighter">
              {score.total_score}
            </span>
            <span className="text-[10px] uppercase font-bold text-slate-400">OUT OF 100</span>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <Award className="h-5 w-5 text-brand-400" />
              <h2 className="text-lg font-bold text-white tracking-tight">
                Opportunity Score Assessment
              </h2>
            </div>
            <div className="mt-1.5 flex items-center space-x-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getScoreBadgeBg(
                  score.total_score
                )}`}
              >
                {score.verdict}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Info className="h-3.5 w-3.5" /> Analytical agent recommendation
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Analytical Reasoning */}
      <div className="my-5 p-4 rounded-xl bg-slate-850 border border-slate-800 text-sm text-slate-300 leading-relaxed">
        <strong className="text-white block mb-1 text-xs uppercase tracking-wider">
          Evaluation Rationale:
        </strong>
        {score.reasoning}
      </div>

      {/* Factor Breakdown */}
      {score.factors && score.factors.length > 0 && (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <TrendingUp className="h-4 w-4 text-brand-400" /> Contributing Opportunity Factors:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {score.factors.map((factor, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span className="text-slate-200">{factor.factor_name}</span>
                  <span className="font-mono text-brand-400 font-bold">
                    {factor.score}/100 <span className="text-slate-500">({(factor.weight * 100).toFixed(0)}% wt)</span>
                  </span>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-gradient-to-r from-brand-600 to-emerald-400 rounded-full"
                    style={{ width: `${factor.score}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400 leading-tight">
                  {factor.commentary}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
