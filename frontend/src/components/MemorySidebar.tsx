import React from 'react';
import { Database, Clock, Tag, ExternalLink } from 'lucide-react';
import { MemoryItem } from '../types/agent';

interface MemorySidebarProps {
  memories: MemoryItem[];
  retrievedInSession: MemoryItem[];
}

export const MemorySidebar: React.FC<MemorySidebarProps> = ({
  memories,
  retrievedInSession,
}) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'startup_idea':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
      case 'competitor':
        return 'bg-blue-500/10 text-blue-300 border-blue-500/30';
      case 'pricing_benchmark':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
      case 'recommendation':
        return 'bg-purple-500/10 text-purple-300 border-purple-500/30';
      default:
        return 'bg-slate-700/40 text-slate-300 border-slate-700';
    }
  };

  const retrievedIds = new Set(retrievedInSession.map((m) => m.id));

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <Database className="h-5 w-5 text-purple-400" />
          <h2 className="text-sm font-bold tracking-wider uppercase text-slate-200">
            Persistent SQLite Memory
          </h2>
        </div>
        <span className="text-xs font-mono text-purple-400 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-800/40">
          {memories.length} Stored
        </span>
      </div>

      {/* Active Session Recall Banner */}
      {retrievedInSession.length > 0 && (
        <div className="mb-4 p-3 rounded-xl bg-purple-950/30 border border-purple-800/40 text-xs">
          <span className="font-bold text-purple-300 flex items-center gap-1 mb-1">
            🧠 Active Session Memory Recall ({retrievedInSession.length})
          </span>
          <p className="text-slate-300 text-[11px]">
            The agent retrieved previous research context to inform current analysis.
          </p>
        </div>
      )}

      {memories.length === 0 ? (
        <div className="text-center py-8 text-slate-500 text-xs">
          <Database className="h-8 w-8 mx-auto mb-2 opacity-30 text-purple-400" />
          <p>No research memories stored yet.</p>
          <p className="text-[11px] mt-1 text-slate-600">
            Completed research will persist here across browser refreshes & sessions.
          </p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
          {memories.map((item) => {
            const isRecalled = retrievedIds.has(item.id);
            return (
              <div
                key={item.id}
                className={`p-3 rounded-xl border transition-all text-xs ${
                  isRecalled
                    ? 'bg-purple-950/20 border-purple-500/40 shadow-sm shadow-purple-500/10'
                    : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getCategoryColor(
                      item.category
                    )}`}
                  >
                    {item.category.replace('_', ' ')}
                  </span>
                  <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                    <Clock className="h-3 w-3" />
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                </div>

                <h4 className="font-semibold text-slate-200 mb-1 leading-snug">
                  {item.topic}
                </h4>

                <p className="text-slate-400 text-[11px] leading-relaxed line-clamp-3">
                  {item.content}
                </p>

                {item.source_url && (
                  <a
                    href={item.source_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center space-x-1 text-[10px] text-brand-400 hover:underline font-mono"
                  >
                    <span>{item.source_url.replace('https://', '').slice(0, 30)}...</span>
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
