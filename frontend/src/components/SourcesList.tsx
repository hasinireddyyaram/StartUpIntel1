import React from 'react';
import { Globe, ExternalLink, Link2 } from 'lucide-react';
import { SourceCitation } from '../types/agent';

interface SourcesListProps {
  sources: SourceCitation[];
}

export const SourcesList: React.FC<SourcesListProps> = ({ sources }) => {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <Link2 className="h-5 w-5 text-emerald-400" />
          <h2 className="text-sm font-bold tracking-wider uppercase text-slate-200">
            Traceable Citations ({sources.length})
          </h2>
        </div>
        <span className="text-xs text-slate-400 font-mono">Tavily Verified</span>
      </div>

      <div className="space-y-3">
        {sources.map((src, idx) => (
          <a
            key={idx}
            href={src.url}
            target="_blank"
            rel="noreferrer"
            className="block p-3 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-emerald-500/40 hover:bg-slate-850/80 transition-all text-xs group"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <h4 className="font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span className="line-clamp-1">{src.title}</span>
              </h4>
              <ExternalLink className="h-3 w-3 text-slate-500 group-hover:text-slate-300 shrink-0" />
            </div>

            {src.snippet && (
              <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2 mt-1">
                {src.snippet}
              </p>
            )}

            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <span className="truncate max-w-[200px]">{src.url}</span>
              {src.relevance_score && (
                <span className="text-emerald-400/90 font-bold">
                  Score: {(src.relevance_score * 100).toFixed(0)}%
                </span>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
