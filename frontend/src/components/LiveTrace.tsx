import React, { useRef, useEffect } from 'react';
import { 
  Terminal, Brain, Globe, Calculator, Database, ShieldAlert, 
  Sparkles, CheckCircle, RefreshCw, Activity 
} from 'lucide-react';
import { TraceEvent } from '../types/agent';

interface LiveTraceProps {
  trace: TraceEvent[];
  isStreaming: boolean;
}

export const LiveTrace: React.FC<LiveTraceProps> = ({ trace, isStreaming }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [trace]);

  const getTraceIcon = (event: TraceEvent) => {
    switch (event.type) {
      case 'tool_call':
        if (event.tool === 'calculator') return <Calculator className="h-4 w-4 text-blue-400" />;
        if (event.tool === 'memory') return <Database className="h-4 w-4 text-purple-400" />;
        return <Globe className="h-4 w-4 text-emerald-400" />;
      case 'tool_result':
        return <CheckCircle className="h-4 w-4 text-emerald-400" />;
      case 'confidence_check':
        return <Activity className="h-4 w-4 text-sky-400" />;
      case 'replan':
        return <RefreshCw className="h-4 w-4 text-amber-400 animate-spin" />;
      case 'memory_retrieved':
        return <Database className="h-4 w-4 text-purple-400" />;
      case 'score_generated':
        return <Sparkles className="h-4 w-4 text-yellow-400" />;
      case 'error':
        return <ShieldAlert className="h-4 w-4 text-red-400" />;
      default:
        return <Brain className="h-4 w-4 text-brand-400" />;
    }
  };

  const getEventBorderClass = (type: string) => {
    switch (type) {
      case 'replan':
        return 'border-amber-500/50 bg-amber-950/20';
      case 'confidence_check':
        return 'border-sky-500/30 bg-sky-950/20';
      case 'tool_call':
      case 'tool_result':
        return 'border-emerald-500/20 bg-slate-900/60';
      case 'memory_retrieved':
        return 'border-purple-500/30 bg-purple-950/20';
      case 'score_generated':
        return 'border-yellow-500/30 bg-yellow-950/20';
      default:
        return 'border-slate-800 bg-slate-900/40';
    }
  };

  if (!trace || trace.length === 0) {
    return null;
  }

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl flex flex-col h-[480px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center space-x-2">
          <Terminal className="h-5 w-5 text-brand-400" />
          <h2 className="text-sm font-bold tracking-wider uppercase text-slate-200">
            Live Agent Execution Trace
          </h2>
        </div>
        {isStreaming && (
          <div className="flex items-center space-x-1.5 text-xs text-brand-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping" />
            <span>Streaming Real-Time Agent Events</span>
          </div>
        )}
      </div>

      {/* Trace Log Feed */}
      <div className="flex-1 overflow-y-auto space-y-2.5 pr-2 font-mono text-xs">
        {trace.map((item) => (
          <div
            key={item.id}
            className={`p-3 rounded-xl border transition-all duration-200 ${getEventBorderClass(
              item.type
            )}`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-2">
                <span className="p-1 rounded-md bg-slate-800/80 shrink-0">
                  {getTraceIcon(item)}
                </span>
                <span className="font-semibold text-slate-200">{item.title}</span>
              </div>
              <span className="text-[10px] text-slate-500">
                {new Date(item.timestamp).toLocaleTimeString()}
              </span>
            </div>

            {item.details && (
              <p className="text-slate-400 mt-1 pl-7 leading-relaxed whitespace-pre-line">
                {item.details}
              </p>
            )}

            {item.confidence !== undefined && (
              <div className="mt-2 pl-7 flex items-center space-x-2">
                <div className="w-32 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      item.confidence >= 0.7 ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                    style={{ width: `${item.confidence * 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400">
                  Confidence: {(item.confidence * 100).toFixed(0)}%
                </span>
              </div>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
