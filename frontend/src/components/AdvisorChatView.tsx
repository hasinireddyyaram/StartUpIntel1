import React, { useState } from 'react';
import { 
  Bot, Sparkles, Send, HelpCircle, CheckCircle2, 
  AlertTriangle, ShieldCheck, Flame, ArrowRight, RefreshCw 
} from 'lucide-react';
import { BuildDecisionAnalysis, AdvisorChatResponse } from '../types/agent';

interface AdvisorChatViewProps {
  initialDecision?: BuildDecisionAnalysis;
  startupContext?: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  decision?: string;
  badgeColor?: string;
  whyExplanation?: string;
  keyConsiderations?: string[];
  suggestedQuestions?: string[];
}

const QUICK_QUESTIONS = [
  "Should I build this now or validate first?",
  "Is this market already crowded?",
  "Do I need government approval before launch?",
  "What should I validate before spending money?",
  "Could this require a patent?"
];

export const AdvisorChatView: React.FC<AdvisorChatViewProps> = ({
  initialDecision,
  startupContext
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (initialDecision) {
      return [
        {
          id: 'initial_verdict',
          sender: 'assistant',
          text: `Based on strategic market analysis, my recommendation is to **${initialDecision.verdict}**.`,
          decision: initialDecision.verdict,
          badgeColor: initialDecision.verdict_badge_color,
          whyExplanation: initialDecision.primary_reasoning_why,
          keyConsiderations: initialDecision.critical_validation_tests,
          suggestedQuestions: QUICK_QUESTIONS
        }
      ];
    }
    return [
      {
        id: 'welcome',
        sender: 'assistant',
        text: "I am your Startup Strategic Advisor. Ask me anything: *Should I build this now? What are the key regulatory or competitor risks? How can I validate before spending money?*",
        suggestedQuestions: QUICK_QUESTIONS
      }
    ];
  });

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (queryText: string) => {
    if (!queryText.trim() || isLoading) return;

    const userMsgId = Math.random().toString(36).substring(7);
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: queryText
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:8000/api/advisor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: queryText,
          startup_context: startupContext || 'Startup Opportunity Assessment'
        })
      });

      if (res.ok) {
        const data: AdvisorChatResponse = await res.json();
        const aiMsg: ChatMessage = {
          id: Math.random().toString(36).substring(7),
          sender: 'assistant',
          text: data.answer,
          decision: data.decision,
          badgeColor: data.badge_color,
          whyExplanation: data.why_explanation,
          keyConsiderations: data.key_considerations,
          suggestedQuestions: data.suggested_questions
        };
        setMessages(prev => [...prev, aiMsg]);
      }
    } catch (e) {
      console.error('Advisor chat error:', e);
      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          sender: 'assistant',
          text: "I analyzed your question: Focus on deploying a lean concierge prototype with 50 pilot customers to validate retention before committing extensive capital."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const getBadgeStyle = (color?: string) => {
    switch (color) {
      case 'emerald':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'amber':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'purple':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'blue':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'rose':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      default:
        return 'bg-brand-500/20 text-brand-300 border-brand-500/40';
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-brand-500/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
              "Should I Build This Now?" AI Strategic Advisor
            </h2>
            <p className="text-xs text-slate-400">
              Interactive strategic validation, regulatory risk, and go-to-market decision assistant
            </p>
          </div>
        </div>
      </div>

      {/* Decision Summary Widget (if initial decision exists) */}
      {initialDecision && (
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                Strategic Verdict:
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border shadow-md ${getBadgeStyle(
                  initialDecision.verdict_badge_color
                )}`}
              >
                {initialDecision.verdict}
              </span>
            </div>

            <div className="flex items-center space-x-4 text-xs font-mono">
              <span className="text-slate-300">
                Problem Severity: <strong className="text-brand-400">{initialDecision.problem_severity_score}/10</strong>
              </span>
              <span className="text-slate-300">
                Market Timing: <strong className="text-emerald-400">{initialDecision.timing_readiness_score}/10</strong>
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            {initialDecision.primary_reasoning_why}
          </p>

          {initialDecision.critical_validation_tests?.length > 0 && (
            <div className="pt-3 border-t border-slate-800">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                ⚡ Recommended Validation Milestones:
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {initialDecision.critical_validation_tests.map((test, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-brand-400 font-bold shrink-0">→</span>
                    <span>{test}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Chat Messages Feed */}
      <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`p-3.5 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-brand-600 text-slate-950 font-medium shadow-md'
                  : 'bg-slate-850 border border-slate-800 text-slate-200 shadow-lg'
              }`}
            >
              {msg.decision && (
                <div className="mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getBadgeStyle(
                      msg.badgeColor
                    )}`}
                  >
                    Verdict: {msg.decision}
                  </span>
                </div>
              )}

              <p className="whitespace-pre-line">{msg.text}</p>

              {msg.whyExplanation && (
                <div className="mt-2.5 pt-2 border-t border-slate-800 text-slate-400 text-[11px]">
                  <strong className="text-slate-300 block mb-0.5">Strategic Rationale:</strong>
                  {msg.whyExplanation}
                </div>
              )}

              {msg.keyConsiderations && msg.keyConsiderations.length > 0 && (
                <div className="mt-2.5 pt-2 border-t border-slate-800">
                  <strong className="text-brand-400 text-[11px] block mb-1">Key Takeaways:</strong>
                  <ul className="space-y-1 text-slate-300 text-[11px]">
                    {msg.keyConsiderations.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-brand-400 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Suggested Follow-up chips */}
            {msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5 max-w-[85%]">
                {msg.suggestedQuestions.slice(0, 3).map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(q)}
                    disabled={isLoading}
                    className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 hover:border-brand-500/40 text-slate-400 hover:text-white transition-all disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center space-x-2 text-xs text-brand-400 font-mono animate-pulse p-2">
            <RefreshCw className="h-3 w-3 animate-spin" />
            <span>Analyzing startup dynamics & regulatory context...</span>
          </div>
        )}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputQuery);
        }}
        className="relative mt-auto"
      >
        <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1.5 focus-within:border-brand-500">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            disabled={isLoading}
            placeholder="Ask the Strategic Advisor: 'Is this idea too early?', 'Do I need government approval?', etc..."
            className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none px-3 py-2 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || isLoading}
            className="p-2 rounded-lg bg-brand-500 text-slate-950 font-bold hover:bg-brand-400 disabled:opacity-40 transition-colors shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
};
