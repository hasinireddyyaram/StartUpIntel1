import React, { useState } from 'react';
import { 
  MessageSquare, Sparkles, X, Send, RefreshCw, 
  ChevronDown, Maximize2, Minimize2, ShieldCheck, Flame 
} from 'lucide-react';
import { AdvisorChatResponse } from '../types/agent';

interface FloatingAdvisorChatProps {
  currentQuestion?: string;
}

interface ChatMsg {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  decision?: string;
  badgeColor?: string;
  whyExplanation?: string;
  keyConsiderations?: string[];
  suggestedQuestions?: string[];
}

const DEFAULT_CHIPS = [
  "Is this startup useful right now?",
  "Are there already competitors?",
  "Do I need government approval?",
  "How much money will I need?",
  "Can I register under Startup India?",
  "Should I build this now?",
  "Can this idea be patented?",
  "What are the biggest risks?",
  "What should I do first?"
];

export const FloatingAdvisorChat: React.FC<FloatingAdvisorChatProps> = ({ currentQuestion }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "👋 Hi! I am **Ask StartupIntel**, your AI Startup & Strategic Decision Advisor. Ask me anything about market viability, competitor moats, Indian government compliance, patent considerations, or capital needs!",
      suggestedQuestions: DEFAULT_CHIPS
    }
  ]);

  const handleSend = async (queryText: string) => {
    if (!queryText.trim() || isLoading) return;

    const userMsg: ChatMsg = {
      id: Math.random().toString(36).substring(7),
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
          startup_context: currentQuestion || 'Startup Intel Research Context'
        })
      });

      if (res.ok) {
        const data: AdvisorChatResponse = await res.json();
        const aiMsg: ChatMsg = {
          id: Math.random().toString(36).substring(7),
          sender: 'assistant',
          text: data.answer,
          decision: data.decision,
          badgeColor: data.badge_color,
          whyExplanation: data.why_explanation,
          keyConsiderations: data.key_considerations,
          suggestedQuestions: data.suggested_questions || DEFAULT_CHIPS.slice(0, 3)
        };
        setMessages(prev => [...prev, aiMsg]);
      }
    } catch (e) {
      console.error('Floating advisor error:', e);
      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          sender: 'assistant',
          text: "Focus on validating customer willingness to pay and deploying a lean MVP before investing heavy capital."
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
      case 'rose':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      default:
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Minimized / Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center space-x-2 px-4 py-3 rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-emerald-500 text-slate-950 font-extrabold shadow-2xl hover:shadow-brand-500/30 hover:scale-105 active:scale-95 transition-all"
        >
          <div className="relative">
            <Sparkles className="h-5 w-5 animate-spin-slow" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-300 animate-ping" />
          </div>
          <span className="text-sm font-bold tracking-wide">Ask StartupIntel</span>
        </button>
      )}

      {/* Expanded Floating Chat Panel */}
      {isOpen && (
        <div
          className={`bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col transition-all duration-200 overflow-hidden ${
            isMinimized
              ? 'w-80 h-14'
              : 'w-[90vw] sm:w-[420px] md:w-[460px] h-[580px] max-h-[85vh]'
          }`}
        >
          {/* Header */}
          <div className="p-3.5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-slate-950 font-bold">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  Ask StartupIntel <span className="text-[10px] text-emerald-400 font-mono">LIVE</span>
                </h3>
                {currentQuestion && (
                  <p className="text-[10px] text-slate-400 truncate max-w-[220px]">
                    Context: {currentQuestion}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                {isMinimized ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`p-3 rounded-2xl max-w-[90%] text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-brand-600 text-slate-950 font-semibold'
                          : 'bg-slate-850 border border-slate-800 text-slate-200 shadow-md'
                      }`}
                    >
                      {msg.decision && (
                        <div className="mb-1.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getBadgeStyle(
                              msg.badgeColor
                            )}`}
                          >
                            Verdict: {msg.decision}
                          </span>
                        </div>
                      )}

                      <p className="whitespace-pre-line">{msg.text}</p>

                      {msg.whyExplanation && (
                        <div className="mt-2 pt-2 border-t border-slate-800 text-slate-400 text-[11px]">
                          <strong className="text-slate-300 block mb-0.5">Why this matters:</strong>
                          {msg.whyExplanation}
                        </div>
                      )}

                      {msg.keyConsiderations && msg.keyConsiderations.length > 0 && (
                        <div className="mt-2 pt-1.5 border-t border-slate-800 text-[11px]">
                          <strong className="text-brand-400 block mb-1">Key Takeaways:</strong>
                          <ul className="space-y-1 text-slate-300">
                            {msg.keyConsiderations.map((item, idx) => (
                              <li key={idx} className="flex items-start space-x-1">
                                <span className="text-brand-400 font-bold">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Quick suggestion chips */}
                    {msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1 max-w-[90%]">
                        {msg.suggestedQuestions.slice(0, 3).map((q, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSend(q)}
                            disabled={isLoading}
                            className="text-[10px] px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 hover:border-brand-500/40 text-slate-400 hover:text-white transition-all disabled:opacity-50 text-left"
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
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    <span>Analyzing startup intelligence & Indian regulatory data...</span>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <form
                onSubmit={e => {
                  e.preventDefault();
                  handleSend(inputQuery);
                }}
                className="p-3 bg-slate-950 border-t border-slate-800"
              >
                <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 focus-within:border-brand-500">
                  <input
                    type="text"
                    value={inputQuery}
                    onChange={e => setInputQuery(e.target.value)}
                    disabled={isLoading}
                    placeholder="Ask: 'Should I build this now?', 'Do I need GST?', etc..."
                    className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!inputQuery.trim() || isLoading}
                    className="p-1.5 rounded-lg bg-brand-500 text-slate-950 font-bold hover:bg-brand-400 disabled:opacity-40 transition-colors shrink-0"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
};
