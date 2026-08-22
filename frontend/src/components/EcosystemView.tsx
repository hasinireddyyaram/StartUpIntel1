import React, { useState } from 'react';
import { 
  Rocket, Briefcase, Users, Compass, Dumbbell, 
  ExternalLink, CheckCircle, Flame, HeartPulse, Building2 
} from 'lucide-react';
import { EcosystemIntelligence } from '../types/agent';

interface EcosystemViewProps {
  ecosystem: EcosystemIntelligence;
}

export const EcosystemView: React.FC<EcosystemViewProps> = ({ ecosystem }) => {
  const [activeTab, setActiveTab] = useState<'accelerators' | 'angels' | 'mentors' | 'networking' | 'wellness'>('accelerators');

  if (!ecosystem) return null;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <Rocket className="h-5 w-5 text-brand-400" />
            <h2 className="text-base font-bold text-white uppercase tracking-wider">
              Startup Ecosystem & Growth Blueprint
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Tailored Accelerators, Angel Investors, Mentors, Networking Hubs, and Founder Wellness
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-slate-800 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('accelerators')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'accelerators'
                ? 'bg-brand-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Rocket className="h-3.5 w-3.5" />
            <span>Accelerators ({ecosystem.incubators_and_accelerators?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('angels')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'angels'
                ? 'bg-blue-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>Angels & VCs ({ecosystem.angel_investors?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('mentors')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'mentors'
                ? 'bg-purple-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Mentors ({ecosystem.mentor_advisory_strategy?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('networking')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'networking'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            <span>Networking Hubs ({ecosystem.networking_and_coworking?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('wellness')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'wellness'
                ? 'bg-rose-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <HeartPulse className="h-3.5 w-3.5" />
            <span>Gym & Wellness ({ecosystem.wellness_and_performance?.length || 0})</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Accelerators & Incubators */}
      {activeTab === 'accelerators' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ecosystem.incubators_and_accelerators?.map((prog, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-brand-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                    {prog.type}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{prog.location}</span>
                </div>

                <h3 className="text-sm font-bold text-white mb-1.5">{prog.name}</h3>
                
                <div className="space-y-1.5 text-xs text-slate-300 mb-3">
                  <p>
                    <strong className="text-slate-400 text-[11px]">Funding/Terms:</strong>{' '}
                    <span className="text-emerald-400 font-mono font-medium">{prog.funding_equity}</span>
                  </p>
                  <p>
                    <strong className="text-slate-400 text-[11px]">Focus:</strong> {prog.focus}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <p className="text-[11px] text-amber-300/90 bg-amber-950/20 p-2 rounded-lg border border-amber-900/30 mb-2.5">
                  💡 <strong className="text-amber-200">Application Tip:</strong> {prog.application_tip}
                </p>
                {prog.url && (
                  <a
                    href={prog.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs text-brand-400 hover:underline font-mono"
                  >
                    <span>Visit Program Portal</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Angel Investors & VCs */}
      {activeTab === 'angels' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ecosystem.angel_investors?.map((inv, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-blue-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {inv.stage}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold">
                    {inv.typical_check}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white mb-1">{inv.name}</h3>
                <p className="text-xs text-slate-400 mb-3">{inv.firm_or_network}</p>

                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300 mb-3">
                  <strong className="text-blue-300 text-[11px] block mb-1">Thesis Alignment:</strong>
                  {inv.thesis_fit}
                </div>
              </div>

              {inv.portfolio_examples?.length > 0 && (
                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                  <strong className="text-slate-300">Portfolio:</strong>{' '}
                  {inv.portfolio_examples.join(', ')}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Mentors & Advisory Strategy */}
      {activeTab === 'mentors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ecosystem.mentor_advisory_strategy?.map((mentor, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-purple-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  Advisory Seat #{idx + 1}
                </span>
                <span className="text-[10px] text-purple-400 font-mono font-semibold">
                  Equity: {mentor.advisory_equity_benchmark}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white mb-1.5">{mentor.domain}</h3>
              
              <p className="text-xs text-slate-300 mb-3">
                <strong className="text-slate-400">Target Profile:</strong> {mentor.ideal_background}
              </p>

              <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-900/30 text-xs text-purple-200">
                <strong className="text-purple-300 block mb-1">Key Advisory Deliverables:</strong>
                {mentor.key_responsibilities}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Networking & Co-Working Hubs */}
      {activeTab === 'networking' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ecosystem.networking_and_coworking?.map((hub, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-amber-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  {hub.hub_type}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">{hub.location}</span>
              </div>

              <h3 className="text-sm font-bold text-white mb-2">{hub.name}</h3>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                {hub.key_perk}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 5: Founder Gym, Health & Mental Resilience */}
      {activeTab === 'wellness' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ecosystem.wellness_and_performance?.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-rose-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 flex items-center gap-1">
                  <Dumbbell className="h-3 w-3" />
                  {item.category}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
              
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300 mb-3 leading-relaxed">
                <strong className="text-rose-300 text-[11px] block mb-1">Actionable Routine:</strong>
                {item.actionable_routine}
              </div>

              <div className="text-[11px] text-emerald-400 font-medium flex items-start gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-400" />
                <span>Impact: {item.founder_impact}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
