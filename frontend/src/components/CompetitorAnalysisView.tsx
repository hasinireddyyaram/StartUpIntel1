import React from 'react';
import { Users, ExternalLink, ShieldCheck, AlertCircle, Sparkles, Layers } from 'lucide-react';
import { ExistingSolutionsAnalysis } from '../types/agent';

interface CompetitorAnalysisViewProps {
  analysis: ExistingSolutionsAnalysis;
}

export const CompetitorAnalysisView: React.FC<CompetitorAnalysisViewProps> = ({ analysis }) => {
  if (!analysis) return null;

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'Exact match':
        return 'bg-rose-500/10 text-rose-300 border-rose-500/30';
      case 'Similar solution':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
      case 'Adjacent competitor':
        return 'bg-blue-500/10 text-blue-300 border-blue-500/30';
      default:
        return 'bg-purple-500/10 text-purple-300 border-purple-500/30';
    }
  };

  const getSaturationBadge = (saturation: string) => {
    if (saturation.toLowerCase().includes('high') || saturation.toLowerCase().includes('crowded')) {
      return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
    }
    if (saturation.toLowerCase().includes('moderate')) {
      return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
    }
    return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-blue-400" />
            <h2 className="text-base font-bold text-white uppercase tracking-wider">
              Existing Solutions & Competition
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Competitive landscape, direct/adjacent alternatives, incumbent weaknesses, and strategic wedges
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400">Market Saturation:</span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider border ${getSaturationBadge(
              analysis.market_saturation
            )}`}
          >
            {analysis.market_saturation}
          </span>
        </div>
      </div>

      {/* Competitor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {analysis.competitors?.map((comp, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-sm font-bold text-white">{comp.name}</h3>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getCategoryBadge(
                    comp.category
                  )}`}
                >
                  {comp.category}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                <strong className="text-slate-400 text-[11px] block mb-0.5">What they offer:</strong>
                {comp.what_they_do}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800">
              <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/80 text-xs text-slate-300">
                <strong className="text-brand-400 text-[11px] block mb-0.5">Your Differentiation Wedge:</strong>
                {comp.key_differentiation}
              </div>

              {comp.url && (
                <div className="mt-2.5 text-right">
                  <a
                    href={comp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-[11px] text-slate-400 hover:text-brand-400 font-mono"
                  >
                    <span>Visit website</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Possible Differentiation Angles */}
      {analysis.possible_differentiation_angles && analysis.possible_differentiation_angles.length > 0 && (
        <div className="p-4 rounded-xl bg-brand-950/20 border border-brand-900/30 mb-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-300 mb-2 flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-brand-400" /> Key Strategic Moats to Exploit:
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {analysis.possible_differentiation_angles.map((angle, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-brand-400 font-bold">•</span>
                <span>{angle}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Search Disclaimer */}
      {analysis.search_disclaimer && (
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-500 flex items-start gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-500" />
          <span>{analysis.search_disclaimer}</span>
        </div>
      )}
    </div>
  );
};
