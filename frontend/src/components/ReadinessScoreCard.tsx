import React from 'react';
import { Target, CheckCircle2, AlertTriangle, ShieldAlert, Sparkles, Activity } from 'lucide-react';
import { StartupReadinessScore } from '../types/agent';

interface ReadinessScoreCardProps {
  score: StartupReadinessScore;
}

export const ReadinessScoreCard: React.FC<ReadinessScoreCardProps> = ({ score }) => {
  if (!score) return null;

  const getScoreColor = (val: number) => {
    if (val >= 80) return 'text-emerald-400 border-emerald-500/50 bg-emerald-950/30';
    if (val >= 60) return 'text-amber-400 border-amber-500/50 bg-amber-950/30';
    return 'text-rose-400 border-rose-500/50 bg-rose-950/30';
  };

  const getStatusPill = (status: string) => {
    switch (status) {
      case 'Strong':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
      case 'Moderate':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
      default:
        return 'bg-rose-500/10 text-rose-300 border-rose-500/30';
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Overall Score */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div className="flex items-center space-x-5">
          <div
            className={`flex flex-col items-center justify-center w-24 h-24 rounded-2xl border-2 shadow-inner shrink-0 ${getScoreColor(
              score.overall_score
            )}`}
          >
            <span className="text-3xl font-extrabold font-mono tracking-tighter">
              {score.overall_score}
            </span>
            <span className="text-[10px] uppercase font-bold text-slate-400">READINESS</span>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-brand-400" />
              <h2 className="text-lg font-bold text-white tracking-tight">
                Startup Readiness Score
              </h2>
            </div>
            <div className="mt-1.5 flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-500/10 text-brand-300 border border-brand-500/30">
                {score.readiness_verdict}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Weaknesses & Vulnerabilities */}
      {score.critical_weaknesses && score.critical_weaknesses.length > 0 && (
        <div className="my-5 p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 text-xs">
          <span className="text-rose-300 font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2">
            <AlertTriangle className="h-4 w-4 text-rose-400" /> Critical Vulnerabilities to Resolve:
          </span>
          <ul className="space-y-1.5 text-slate-300">
            {score.critical_weaknesses.map((weakness, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-rose-400 font-bold">•</span>
                <span>{weakness}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 10 Dimension Breakdown Bars */}
      {score.dimensions && score.dimensions.length > 0 && (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <Target className="h-4 w-4 text-brand-400" /> 10-Dimension Readiness Assessment:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {score.dimensions.map((dim, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-850 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span className="text-slate-200">{dim.dimension}</span>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getStatusPill(
                        dim.status
                      )}`}
                    >
                      {dim.status}
                    </span>
                    <span className="font-mono text-brand-400 font-bold">
                      {dim.score}/100
                    </span>
                  </div>
                </div>

                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-2">
                  <div
                    className={`h-full rounded-full ${
                      dim.score >= 80 ? 'bg-emerald-400' : dim.score >= 60 ? 'bg-amber-400' : 'bg-rose-400'
                    }`}
                    style={{ width: `${dim.score}%` }}
                  />
                </div>

                <p className="text-[11px] text-slate-400 leading-tight">
                  {dim.commentary}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
