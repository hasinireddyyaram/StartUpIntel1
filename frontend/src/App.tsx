import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { QuestionInput } from './components/QuestionInput';
import { PlanView } from './components/PlanView';
import { LiveTrace } from './components/LiveTrace';
import { OpportunityScoreCard } from './components/OpportunityScoreCard';
import { ReportView } from './components/ReportView';
import { MemorySidebar } from './components/MemorySidebar';
import { SourcesList } from './components/SourcesList';
import { FloatingAdvisorChat } from './components/FloatingAdvisorChat';
import { TermsPrivacyModal } from './components/TermsPrivacyModal';
import { useAgentStream } from './hooks/useAgentStream';
import { MemoryItem } from './types/agent';
import { Compass, Wrench, Database, Sparkles, RefreshCw, Zap, Shield, Scale } from 'lucide-react';

export default function App() {
  const {
    isStreaming,
    statusMessage,
    understanding,
    plan,
    trace,
    opportunityScore,
    finalReport,
    retrievedMemories,
    replanCount,
    startResearch,
    resetState,
  } = useAgentStream();

  const [allMemories, setAllMemories] = useState<MemoryItem[]>([]);
  const [currentSessionId] = useState<string>(() => 'session_' + Math.random().toString(36).substring(7));
  const [currentQuestion, setCurrentQuestion] = useState<string>('');
  const [isLegalModalOpen, setIsLegalModalOpen] = useState<boolean>(false);
  const [legalModalTab, setLegalModalTab] = useState<'terms' | 'privacy' | 'cookies' | 'disclaimer'>('terms');

  // Load memories on mount and when research completes
  const fetchMemories = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/memory');
      if (res.ok) {
        const data = await res.json();
        setAllMemories(data.memories || []);
      }
    } catch (e) {
      console.warn('Memory fetch failed:', e);
    }
  };

  useEffect(() => {
    fetchMemories();
  }, []);

  useEffect(() => {
    if (finalReport) {
      fetchMemories();
    }
  }, [finalReport]);

  const handleClearMemory = async () => {
    if (window.confirm('Reset all persistent SQLite memory for a fresh demo?')) {
      try {
        await fetch('http://localhost:8000/api/memory', { method: 'DELETE' });
        setAllMemories([]);
        resetState();
      } catch (e) {
        console.error('Failed to clear memory', e);
      }
    }
  };

  const handleSearch = (question: string) => {
    setCurrentQuestion(question);
    startResearch(question, currentSessionId);
  };

  const openLegalModal = (tab: 'terms' | 'privacy' | 'cookies' | 'disclaimer' = 'terms') => {
    setLegalModalTab(tab);
    setIsLegalModalOpen(true);
  };

  const hasStarted = plan.length > 0 || trace.length > 0 || isStreaming;

  return (
    <div className="min-h-screen bg-[#080d1a] text-slate-100 flex flex-col selection:bg-brand-500 selection:text-black relative">
      {/* Top Header Navigation */}
      <Header
        isStreaming={isStreaming}
        statusMessage={statusMessage}
        memoryCount={allMemories.length}
        onClearMemory={handleClearMemory}
        onOpenLegalPolicies={() => openLegalModal('terms')}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        {/* Main Query Input Hero */}
        <div className="text-center mb-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Autonomous <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-emerald-300">Startup Intelligence</span> Agent
          </h2>
          <p className="mt-2 text-sm text-slate-400 max-w-2xl mx-auto">
            Dynamic research planning, multi-tool execution, cross-session memory recall, compliance checklists, and evidence-based decision support.
          </p>
        </div>

        <QuestionInput onSearch={handleSearch} isStreaming={isStreaming} />

        {/* Re-plan Notification Banner */}
        {replanCount > 0 && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-950/30 border border-amber-500/40 text-amber-300 flex items-center justify-between shadow-lg shadow-amber-500/5 animate-pulse">
            <div className="flex items-center space-x-3">
              <RefreshCw className="h-5 w-5 text-amber-400 shrink-0" />
              <div>
                <span className="font-bold text-sm block">
                  Autonomous Re-Planning Triggered ({replanCount} {replanCount === 1 ? 'Attempt' : 'Attempts'})
                </span>
                <span className="text-xs text-amber-200/80">
                  The agent detected low evidence confidence or missing pricing metrics and dynamically adapted its research strategy.
                </span>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-xs font-mono font-bold text-amber-300 border border-amber-500/30">
              Active Self-Correction
            </span>
          </div>
        )}

        {/* Default Empty State — Agent Hub 4 Pillars */}
        {!hasStarted ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-brand-500/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-4 text-brand-400 group-hover:scale-110 transition-transform">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
                1. Dynamic Plan
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Generates a tailored 3–6 step research blueprint for any startup question without hardcoded sequences.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 text-blue-400 group-hover:scale-110 transition-transform">
                <Wrench className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
                2. Autonomous Tools
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Autonomously invokes Tavily Web Search, Financial TAM/Margin Calculator, and Memory Query tools.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4 text-purple-400 group-hover:scale-110 transition-transform">
                <Database className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
                3. Persistent Memory
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Stores and retrieves insights in SQLite with FTS5. Prior research directly influences future comparisons.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-yellow-500/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mb-4 text-yellow-400 group-hover:scale-110 transition-transform">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
                4. Execute & Re-Plan
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Evaluates confidence, self-corrects via re-planning, and computes a breakdown-backed Opportunity Score (0–100).
              </p>
            </div>
          </div>
        ) : (
          /* Active Research Layout: Left 2 Cols (Plan, Trace, Score, Report) & Right 1 Col (Memory, Sources) */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Main Area (Left 2 Columns) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Dynamic Plan */}
              <PlanView plan={plan} understanding={understanding} />

              {/* Real-time Live Trace Terminal */}
              <LiveTrace trace={trace} isStreaming={isStreaming} />

              {/* Opportunity Score Card */}
              {opportunityScore && (
                <OpportunityScoreCard score={opportunityScore} />
              )}

              {/* Full Executive Report with all Add-on Feature Tabs */}
              {finalReport && (
                <ReportView report={finalReport} />
              )}
            </div>

            {/* Secondary Area (Right 1 Column) */}
            <div className="space-y-6">
              {/* Persistent SQLite Memory */}
              <MemorySidebar
                memories={allMemories}
                retrievedInSession={retrievedMemories}
              />

              {/* Traceable Sources */}
              {finalReport && finalReport.sources && (
                <SourcesList sources={finalReport.sources} />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Floating "Ask StartupIntel" AI Chat Advisor Box */}
      <FloatingAdvisorChat currentQuestion={currentQuestion} />

      {/* Legal & Policy Modal */}
      <TermsPrivacyModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        initialTab={legalModalTab}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            StartupIntel — Built for Hackathon Track 1: Agent Hub (Plan • Use Tools • Remember • Execute • Re-Plan)
          </p>

          <div className="flex items-center space-x-4 text-[11px] text-slate-400">
            <button
              onClick={() => openLegalModal('terms')}
              className="hover:text-brand-400 transition-colors"
            >
              Terms of Service
            </button>
            <span>•</span>
            <button
              onClick={() => openLegalModal('privacy')}
              className="hover:text-brand-400 transition-colors"
            >
              Privacy Policy (DPDP 2023)
            </button>
            <span>•</span>
            <button
              onClick={() => openLegalModal('cookies')}
              className="hover:text-brand-400 transition-colors"
            >
              Cookie Policy
            </button>
            <span>•</span>
            <button
              onClick={() => openLegalModal('disclaimer')}
              className="hover:text-brand-400 transition-colors"
            >
              Disclaimer
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
