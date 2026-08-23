import React, { useState, useEffect } from 'react';
import { Calculator, IndianRupee, Layers, TrendingUp, Info, Sliders, RefreshCw } from 'lucide-react';
import { StartupCostEstimator } from '../types/agent';

interface CostEstimatorViewProps {
  initialEstimator?: StartupCostEstimator;
}

export const CostEstimatorView: React.FC<CostEstimatorViewProps> = ({ initialEstimator }) => {
  const [foundersCount, setFoundersCount] = useState<number>(2);
  const [employeesCount, setEmployeesCount] = useState<number>(3);
  const [officeType, setOfficeType] = useState<string>('coworking');
  const [techStack, setTechStack] = useState<string>('mvp_ai_cloud');
  const [marketingBudget, setMarketingBudget] = useState<number>(35000);
  const [businessType, setBusinessType] = useState<string>('saas_platform');
  const [location, setLocation] = useState<string>('Hyderabad (Tier 1/2 Hub)');

  const [estimator, setEstimator] = useState<StartupCostEstimator | null>(initialEstimator || null);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  const calculateCosts = async () => {
    setIsCalculating(true);
    try {
      const res = await fetch('http://localhost:8000/api/estimator/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          industry: 'tech_edtech',
          business_type: businessType,
          location: location,
          founders_count: foundersCount,
          employees_count: employeesCount,
          office_type: officeType,
          tech_stack_tier: techStack,
          monthly_marketing_budget: marketingBudget
        })
      });
      if (res.ok) {
        const data = await res.json();
        setEstimator(data);
      }
    } catch (e) {
      console.error('Cost calculation failed:', e);
    } finally {
      setIsCalculating(false);
    }
  };

  useEffect(() => {
    calculateCosts();
  }, [foundersCount, employeesCount, officeType, techStack, marketingBudget, businessType, location]);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white uppercase tracking-wider">
              Interactive Startup Cost Estimator
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Adjust team, office, tech stack, and marketing budget for real-time runway and setup projections
          </p>
        </div>

        {isCalculating && (
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 animate-pulse">
            <RefreshCw className="h-3 w-3 animate-spin" /> Recalculating Budget...
          </span>
        )}
      </div>

      {/* Interactive Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-5 rounded-2xl bg-slate-950/60 border border-slate-800 mb-6">
        {/* Founders Slider */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between mb-2">
            <span>Co-Founders:</span>
            <span className="font-mono text-brand-400 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              {foundersCount} Founders
            </span>
          </label>
          <input
            type="range"
            min="1"
            max="5"
            value={foundersCount}
            onChange={(e) => setFoundersCount(parseInt(e.target.value))}
            className="w-full accent-brand-500 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        {/* Early Employees Slider */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between mb-2">
            <span>Early Employees / Interns:</span>
            <span className="font-mono text-blue-400 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              {employeesCount} Staff
            </span>
          </label>
          <input
            type="range"
            min="0"
            max="12"
            value={employeesCount}
            onChange={(e) => setEmployeesCount(parseInt(e.target.value))}
            className="w-full accent-blue-500 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        {/* Monthly Marketing Slider */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between mb-2">
            <span>Monthly Marketing / GTM:</span>
            <span className="font-mono text-emerald-400 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              ₹{marketingBudget.toLocaleString()}/mo
            </span>
          </label>
          <input
            type="range"
            min="10000"
            max="150000"
            step="5000"
            value={marketingBudget}
            onChange={(e) => setMarketingBudget(parseInt(e.target.value))}
            className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        {/* Workspace Type */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">
            Office / Workspace Setup:
          </label>
          <select
            value={officeType}
            onChange={(e) => setOfficeType(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
          >
            <option value="home_remote">Remote / Home-Based (Zero Rent)</option>
            <option value="coworking">Co-Working Flexi/Dedicated Desks (~₹6.5k/seat)</option>
            <option value="dedicated_office">Private Commercial Office Hub (~₹45k/mo)</option>
          </select>
        </div>

        {/* Tech Stack Tier */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">
            Technology Infrastructure:
          </label>
          <select
            value={techStack}
            onChange={(e) => setTechStack(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
          >
            <option value="nocode_lowcost">No-Code MVP & Bubble/Supabase (Lean)</option>
            <option value="mvp_ai_cloud">Cloud SaaS + LLM Token Inference (Standard)</option>
            <option value="custom_scale">High-Concurrency Custom Cluster (Enterprise)</option>
          </select>
        </div>

        {/* Location Hub */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">
            Operational Base City:
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
          >
            <option value="Hyderabad (Tier 1/2 Hub)">Hyderabad (T-Hub / Cyberabad)</option>
            <option value="Bangalore (Tier 1 Hub)">Bangalore (Koramangala / Indiranagar)</option>
            <option value="Delhi NCR">Delhi NCR / Gurgaon</option>
            <option value="Tier-2/3 City">Tier-2/3 Regional Hub (Subsidized Costs)</option>
          </select>
        </div>
      </div>

      {/* Summary KPI Cards */}
      {estimator && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              One-Time Setup & Incorp
            </span>
            <div className="text-2xl font-extrabold font-mono text-white tracking-tight">
              {estimator.one_time_setup_cost}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">MCA SPICe+, 2 Trademark classes, Domain & Tooling</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-850 border border-slate-800">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Monthly Operating Burn
            </span>
            <div className="text-2xl font-extrabold font-mono text-brand-400 tracking-tight">
              {estimator.monthly_operating_cost}
              <span className="text-xs font-normal text-slate-400 font-sans"> / mo</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Payroll, Cloud AI, Office & Marketing</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-850 border border-emerald-500/30 bg-emerald-950/10">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
              Estimated 1st-Year Capital Need
            </span>
            <div className="text-2xl font-extrabold font-mono text-emerald-300 tracking-tight">
              {estimator.estimated_first_year_cost}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">12 Months Full Runway Projection</p>
          </div>
        </div>
      )}

      {/* 3 Budget Scenarios: Minimum / Moderate / High Growth */}
      {estimator && (
        <div className="space-y-4 mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-brand-400" /> Three Budget Execution Scenarios:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Minimum / Bootstrapped */}
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Minimum / Bootstrapped
                </span>
                <div className="text-xl font-bold font-mono text-white mt-2 mb-1">
                  {estimator.minimum_budget.first_year_total}
                </div>
                <div className="text-xs text-slate-400 space-y-1 mb-3">
                  <p>Setup: <strong className="text-slate-300">{estimator.minimum_budget.setup_cost}</strong></p>
                  <p>Monthly Burn: <strong className="text-slate-300">{estimator.minimum_budget.monthly_burn}/mo</strong></p>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                {estimator.minimum_budget.description}
              </p>
            </div>

            {/* Moderate / Recommended */}
            <div className="p-4 rounded-xl bg-slate-850 border-2 border-brand-500/50 bg-brand-950/10 shadow-lg flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                  Moderate / Recommended
                </span>
                <div className="text-xl font-bold font-mono text-emerald-400 mt-2 mb-1">
                  {estimator.moderate_budget.first_year_total}
                </div>
                <div className="text-xs text-slate-400 space-y-1 mb-3">
                  <p>Setup: <strong className="text-slate-200">{estimator.moderate_budget.setup_cost}</strong></p>
                  <p>Monthly Burn: <strong className="text-slate-200">{estimator.moderate_budget.monthly_burn}/mo</strong></p>
                </div>
              </div>
              <p className="text-[11px] text-slate-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                {estimator.moderate_budget.description}
              </p>
            </div>

            {/* High Growth / VC Scaled */}
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  High Growth / VC Scale
                </span>
                <div className="text-xl font-bold font-mono text-white mt-2 mb-1">
                  {estimator.high_growth_budget.first_year_total}
                </div>
                <div className="text-xs text-slate-400 space-y-1 mb-3">
                  <p>Setup: <strong className="text-slate-300">{estimator.high_growth_budget.setup_cost}</strong></p>
                  <p>Monthly Burn: <strong className="text-slate-300">{estimator.high_growth_budget.monthly_burn}/mo</strong></p>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                {estimator.high_growth_budget.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Itemized Expense Breakdown */}
      {estimator?.expense_breakdown && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Itemized Expense Breakdown (First Year):
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {estimator.expense_breakdown.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-850 border border-slate-800 text-xs text-slate-300"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-slate-200">{item.category}</span>
                  <span className="font-mono text-brand-400 font-bold">{item.estimate_range}</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{item.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      {estimator?.disclaimer && (
        <div className="mt-5 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-500 flex items-start gap-1.5">
          <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
          <span>{estimator.disclaimer}</span>
        </div>
      )}
    </div>
  );
};
