import React, { useState } from 'react';
import { Search, ArrowRight, Sparkles, Rocket } from 'lucide-react';

interface QuestionInputProps {
  onSearch: (question: string) => void;
  isStreaming: boolean;
}

const PRESET_QUESTIONS = [
  {
    label: "🎓 Hyderabad AI Tutoring (Demo Scenario)",
    query: "I want to start an AI tutoring business for college students in Hyderabad. Is this a good opportunity?"
  },
  {
    label: "🚀 Hyderabad Accelerators & Angels",
    query: "Who are the best angel investors, accelerators (T-Hub/CIE), and mentors for an AI EdTech startup in Hyderabad?"
  },
  {
    label: "🧴 India D2C Skincare Unit Economics",
    query: "What are the biggest risks and unit economics of launching a D2C skincare brand in India?"
  },
  {
    label: "🧘 Founder Wellness & Gym Blueprint",
    query: "What physical gym routines and mental resilience protocols prevent founder burnout during startup scaling?"
  },
  {
    label: "🧠 Memory Recall Test",
    query: "Now compare my Hyderabad idea with the companies and benchmarks we researched earlier."
  }
];

export const QuestionInput: React.FC<QuestionInputProps> = ({ onSearch, isStreaming }) => {
  const [question, setQuestion] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim() && !isStreaming) {
      onSearch(question.trim());
    }
  };

  const handleSelectPreset = (presetQuery: string) => {
    setQuestion(presetQuery);
    if (!isStreaming) {
      onSearch(presetQuery);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative flex items-center bg-slate-900/90 border-2 border-slate-700/80 rounded-2xl p-2 shadow-2xl transition-all duration-300 focus-within:border-brand-500 focus-within:shadow-brand-500/10">
          <div className="pl-3 pr-2 text-slate-400">
            <Search className="h-6 w-6 text-brand-400 group-focus-within:text-brand-500 transition-colors" />
          </div>
          
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={isStreaming}
            placeholder="What startup or business question do you want to investigate? (Enter any idea in natural language...)"
            className="w-full bg-transparent text-white placeholder-slate-400 text-base md:text-lg focus:outline-none px-2 py-3 font-medium disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={!question.trim() || isStreaming}
            className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-emerald-500 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-brand-500/20 hover:from-brand-500 hover:to-emerald-400 hover:shadow-brand-500/30 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none transition-all duration-200"
          >
            <span>{isStreaming ? 'Analyzing...' : 'Research Opportunity'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>

      {/* Preset Suggestions for judges */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mr-1">
          <Sparkles className="h-3.5 w-3.5 text-brand-400" />
          Demo Presets:
        </span>
        {PRESET_QUESTIONS.map((preset, idx) => (
          <button
            key={idx}
            type="button"
            disabled={isStreaming}
            onClick={() => handleSelectPreset(preset.query)}
            className="text-xs px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-brand-500/40 hover:bg-slate-800/80 text-slate-300 hover:text-white transition-all disabled:opacity-50"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
};
