import React, { useState } from 'react';
import { 
  FileText, CheckSquare, Shield, Award, Scale, Lightbulb, 
  ExternalLink, Clock, AlertCircle, HelpCircle, CheckCircle2 
} from 'lucide-react';
import { GovernmentLegalHub } from '../types/agent';

interface GovernmentLegalViewProps {
  hub: GovernmentLegalHub;
}

export const GovernmentLegalView: React.FC<GovernmentLegalViewProps> = ({ hub }) => {
  const [activeTab, setActiveTab] = useState<'registrations' | 'documents' | 'approvals' | 'startup_india' | 'policies' | 'ip_check'>('registrations');

  if (!hub) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Required':
      case 'Mandatory':
      case 'Mandatory Prior to Operations':
        return 'bg-rose-500/10 text-rose-300 border-rose-500/30';
      case 'Recommended':
      case 'Post-Launch Compliance':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
      case 'Check Eligibility':
      case 'Conditional':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
      default:
        return 'bg-slate-700/40 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <Scale className="h-5 w-5 text-brand-400" />
            <h2 className="text-base font-bold text-white uppercase tracking-wider">
              Government, Legal & Compliance Hub
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Verified Indian regulatory checklists, Startup India benefits, licenses, website policies, and IP guidance
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-slate-800 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('registrations')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'registrations'
                ? 'bg-brand-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <CheckSquare className="h-3.5 w-3.5" />
            <span>Registrations ({hub.registrations?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('documents')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'documents'
                ? 'bg-brand-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Documents ({hub.documents?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('approvals')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'approvals'
                ? 'bg-brand-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Licenses ({hub.approvals_and_licenses?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('startup_india')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'startup_india'
                ? 'bg-brand-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            <span>Startup India</span>
          </button>

          <button
            onClick={() => setActiveTab('policies')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'policies'
                ? 'bg-brand-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            <span>Policies ({hub.policies?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('ip_check')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'ip_check'
                ? 'bg-brand-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>Patent / IP</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Government Registration Checklist */}
      {activeTab === 'registrations' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hub.registrations?.map((reg, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                      {reg.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusBadge(
                        reg.status
                      )}`}
                    >
                      {reg.status}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white mb-1.5">{reg.name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">{reg.why_needed}</p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">Official Portal:</span>
                  <a
                    href={reg.official_portal_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs text-brand-400 hover:underline font-mono"
                  >
                    <span>{reg.official_portal_url.replace('https://www.', '').replace('https://', '').split('/')[0]}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Government Documents */}
      {activeTab === 'documents' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hub.documents?.map((doc, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-slate-700 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusBadge(
                      doc.requirement_type
                    )}`}
                  >
                    {doc.requirement_type}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                    <Clock className="h-3 w-3 text-slate-500" />
                    {doc.timeline}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white mb-1.5">{doc.name}</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">{doc.purpose}</p>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 text-[11px]">{doc.official_source_name}</span>
                  <a
                    href={doc.official_source_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-brand-400 hover:underline inline-flex items-center gap-1 text-[11px] font-mono"
                  >
                    <span>Authority Link</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Approvals & Licenses */}
      {activeTab === 'approvals' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hub.approvals_and_licenses?.map((appr, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-slate-700 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusBadge(
                      appr.status
                    )}`}
                  >
                    {appr.status}
                  </span>
                  <span className="text-[11px] text-emerald-400 font-mono font-medium">
                    Fee: {appr.estimated_government_fee}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white mb-1">{appr.name}</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-2.5">{appr.reason}</p>

                <div className="space-y-1.5 text-xs text-slate-400 bg-slate-900/60 p-3 rounded-lg border border-slate-800 mb-3">
                  <p><strong className="text-slate-300">Eligibility:</strong> {appr.eligibility}</p>
                  <p><strong className="text-slate-300">Processing Time:</strong> {appr.estimated_processing_time}</p>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-400 text-[11px]">{appr.official_source}</span>
                  <a
                    href={appr.official_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-brand-400 hover:underline inline-flex items-center gap-1 text-[11px] font-mono"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Startup India Guide */}
      {activeTab === 'startup_india' && hub.startup_india && (
        <div className="space-y-5">
          {/* Key Benefits Grid */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Award className="h-4 w-4 text-brand-400" /> Government Tax & Grant Benefits:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {hub.startup_india.tax_and_funding_benefits.map((b, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-850 border border-slate-800">
                  <h4 className="text-xs font-bold text-emerald-400 mb-1">{b.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{b.benefit}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Process & Eligibility */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-slate-800">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> DPIIT Eligibility Criteria:
              </h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {hub.startup_india.eligibility_criteria.map((crit, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-brand-400 font-bold shrink-0">✓</span>
                    <span>{crit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-blue-400" /> Step-by-Step Recognition Process:
              </h3>
              <div className="space-y-2 text-xs text-slate-300">
                {hub.startup_india.recognition_process_steps.map((step, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                    {step}
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <a
                  href={hub.startup_india.official_portal_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-brand-500 text-slate-950 font-bold text-xs shadow-md hover:bg-brand-400 transition-all"
                >
                  <span>Apply on Startup India Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Website Policies & Terms */}
      {activeTab === 'policies' && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-900/40 text-xs text-amber-200 flex items-start gap-2 mb-2">
            <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Legal Advisory Notice:</strong> These policy frameworks are structured analytical guidelines. Engage a qualified legal professional prior to live commercial deployment.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hub.policies?.map((pol, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-850 border border-slate-800 hover:border-slate-700 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-white">{pol.name}</h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Mandatory
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300">
                    <strong className="text-slate-400 text-[11px] block mb-1">Key Clauses Needed:</strong>
                    {pol.key_clauses_needed}
                  </div>

                  <p className="text-[11px] text-slate-400 italic">
                    💡 {pol.legal_review_advisory}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 6: Intellectual Property & Patent Check */}
      {activeTab === 'ip_check' && hub.ip_check && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-850 border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Patentability Assessment (Indian Patent Act 1970)
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                {hub.ip_check.patentability_assessment}
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              {hub.ip_check.novelty_and_prior_art_concerns}
            </p>
            <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-900/30 text-xs text-amber-300/90">
              ⚖️ <strong className="text-amber-200">Legal Notice:</strong> {hub.ip_check.ip_attorney_advisory_note}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-800">
              <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1.5">
                Trademark Strategy
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {hub.ip_check.trademark_recommendations}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-850 border border-slate-800">
              <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-1.5">
                Copyright & Code IP
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {hub.ip_check.copyright_and_code_ip}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-850 border border-slate-800">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1.5">
                Trade Secrets Protection
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {hub.ip_check.trade_secrets_strategy}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
