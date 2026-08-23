import React from 'react';
import { Sparkles, Brain, Database, RefreshCw, Scale } from 'lucide-react';

interface HeaderProps {
  isStreaming: boolean;
  statusMessage: string;
  memoryCount: number;
  onClearMemory: () => void;
  onOpenLegalPolicies?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isStreaming,
  statusMessage,
  memoryCount,
  onClearMemory,
  onOpenLegalPolicies,
}) => {
  return (
    <header className="border-b border-slate-800 bg-[#0d1424]/90 backdrop-blur-md sticky top-0 z-40 px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center shadow-lg shadow-brand-500/20">
            <Sparkles className="h-5 w-5 text-slate-950 font-bold" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                Startup<span className="text-brand-500">Intel</span>
              </h1>
              <span className="px-2 py-0.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20">
                Agent Hub
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Autonomous Startup Intelligence & Research Agent
            </p>
          </div>
        </div>

        {/* Live Status, Memory Badge & Legal Button */}
        <div className="flex items-center space-x-3 flex-wrap justify-end">
          {isStreaming && (
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-medium animate-pulse">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping" />
              <span>{statusMessage || 'Agent executing workflow...'}</span>
            </div>
          )}

          {/* Legal / Policy Modal Trigger */}
          {onOpenLegalPolicies && (
            <button
              onClick={onOpenLegalPolicies}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700/60 hover:border-brand-500/40 text-xs text-slate-300 hover:text-white transition-all shadow-sm"
              title="View StartupIntel Terms, Privacy Policy (DPDP 2023), and Disclaimers"
            >
              <Scale className="h-3.5 w-3.5 text-brand-400" />
              <span>Legal & Policies</span>
            </button>
          )}

          {/* SQLite Memory Counter */}
          <div className="flex items-center space-x-2 bg-slate-900/80 border border-slate-700/60 rounded-lg px-3 py-1.5 text-xs">
            <Database className="h-4 w-4 text-emerald-400" />
            <span className="text-slate-300">
              SQLite Memory: <strong className="text-white">{memoryCount}</strong> items
            </span>
            <button
              onClick={onClearMemory}
              title="Reset memory database for clean demo"
              className="text-slate-500 hover:text-slate-300 transition-colors ml-1 p-0.5"
            >
              <RefreshCw className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
