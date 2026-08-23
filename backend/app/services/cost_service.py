from typing import Dict, Any, List
from ..models.report import StartupCostEstimator, BudgetTier, CostBreakdownItem

class CostCalculatorService:
    @staticmethod
    def calculate_costs(
        industry: str = "tech_edtech",
        business_type: str = "saas_platform",
        location: str = "Hyderabad (Tier 1/2 Hub)",
        founders_count: int = 2,
        employees_count: int = 3,
        office_type: str = "coworking", # "home_remote", "coworking", "dedicated_office"
        tech_stack_tier: str = "mvp_ai_cloud", # "nocode_lowcost", "mvp_ai_cloud", "custom_scale"
        monthly_marketing_budget: int = 35000
    ) -> StartupCostEstimator:
        # Base setup costs (Incorporation, trademark, initial tooling)
        incorp_cost = 15000 # MCA SPICe+ & Stamp duty
        trademark_cost = 9000 # 2 classes @ ₹4,500 startup subsidized rate
        branding_domain = 8000 # Domain, GSuite, Brand kit
        
        # Tech setup
        if tech_stack_tier == "nocode_lowcost":
            tech_setup = 15000
            monthly_tech = 8000
        elif tech_stack_tier == "custom_scale":
            tech_setup = 90000
            monthly_tech = 35000
        else: # mvp_ai_cloud
            tech_setup = 40000
            monthly_tech = 18000

        # Workspace monthly
        if office_type == "home_remote":
            monthly_office = 3000 # High-speed broadband & power backup
        elif office_type == "dedicated_office":
            monthly_office = 45000
        else: # coworking
            monthly_office = (founders_count + employees_count) * 6500

        # Payroll monthly (Stipends for early team / intern engineers)
        monthly_payroll = employees_count * 25000

        # Monthly compliance & accounting
        monthly_compliance = 6000 # CA/CS retainer, GST filing, TDS

        total_setup_cost = incorp_cost + trademark_cost + branding_domain + tech_setup + 20000 # buffer
        monthly_operating = monthly_tech + monthly_office + monthly_payroll + monthly_marketing_budget + monthly_compliance
        first_year_total = total_setup_cost + (monthly_operating * 12)

        # Minimum Budget (Ultra Lean / Bootstrapped)
        min_setup = total_setup_cost * 0.65
        min_monthly = (monthly_operating - monthly_payroll * 0.5) * 0.70
        min_first_year = min_setup + (min_monthly * 12)

        # Moderate Budget (Recommended Seed / Accelerated)
        mod_setup = total_setup_cost
        mod_monthly = monthly_operating
        mod_first_year = first_year_total

        # High Growth Budget (Well Funded / Rapid Scale)
        high_setup = total_setup_cost * 1.8
        high_monthly = monthly_operating * 2.4
        high_first_year = high_setup + (high_monthly * 12)

        breakdown: List[CostBreakdownItem] = [
            CostBreakdownItem(
                category="Entity Incorporation & Legal Setup",
                estimate_range=f"₹{incorp_cost + trademark_cost:,.0f}",
                details="Private Limited incorporation (SPICe+), 2 Trademark classes, PAN, TAN, GST & Startup India filing."
            ),
            CostBreakdownItem(
                category="Cloud Hosting & AI API Compute",
                estimate_range=f"₹{monthly_tech * 12:,.0f} / year",
                details=f"LLM token inference, vector database hosting, AWS/GCP servers and database backups (~₹{monthly_tech:,.0f}/mo)."
            ),
            CostBreakdownItem(
                category="Workspace & Co-Working Seats",
                estimate_range=f"₹{monthly_office * 12:,.0f} / year",
                details=f"{office_type.replace('_', ' ').title()} access for {founders_count + employees_count} team members (~₹{monthly_office:,.0f}/mo)."
            ),
            CostBreakdownItem(
                category="Early Team Stipends & Payroll",
                estimate_range=f"₹{monthly_payroll * 12:,.0f} / year",
                details=f"Core salaries/stipends for {employees_count} early developers/growth operators (~₹{monthly_payroll:,.0f}/mo)."
            ),
            CostBreakdownItem(
                category="Performance Marketing & Campus GTM",
                estimate_range=f"₹{monthly_marketing_budget * 12:,.0f} / year",
                details=f"Targeted student ad campaigns, campus ambassador incentives, and referral reward pools (~₹{monthly_marketing_budget:,.0f}/mo)."
            ),
            CostBreakdownItem(
                category="Statutory Compliance & Accounting",
                estimate_range=f"₹{monthly_compliance * 12:,.0f} / year",
                details="Chartered Accountant retainer for monthly GST filings, quarterly TDS, and annual ROC compliance."
            )
        ]

        return StartupCostEstimator(
            one_time_setup_cost=f"₹{total_setup_cost:,.0f}",
            monthly_operating_cost=f"₹{monthly_operating:,.0f}",
            estimated_first_year_cost=f"₹{first_year_total:,.0f}",
            minimum_budget=BudgetTier(
                setup_cost=f"₹{min_setup:,.0f}",
                monthly_burn=f"₹{min_monthly:,.0f}",
                first_year_total=f"₹{min_first_year:,.0f}",
                description="Bootstrapped MVP model with remote founders, minimal initial ad spend, and lean cloud tier."
            ),
            moderate_budget=BudgetTier(
                setup_cost=f"₹{mod_setup:,.0f}",
                monthly_burn=f"₹{mod_monthly:,.0f}",
                first_year_total=f"₹{mod_first_year:,.0f}",
                description="Balanced seed-funded model with dedicated co-working seats, 3 paid staff, and consistent GTM marketing."
            ),
            high_growth_budget=BudgetTier(
                setup_cost=f"₹{high_setup:,.0f}",
                monthly_burn=f"₹{high_monthly:,.0f}",
                first_year_total=f"₹{high_first_year:,.0f}",
                description="Aggressive scaling trajectory with senior engineering hires, extensive paid acquisition, and multi-campus launch."
            ),
            expense_breakdown=breakdown,
            disclaimer="All figures are analytical estimates based on prevailing Indian tech/startup benchmarks. Actual capital requirements depend on vendor contracts, talent negotiations, and revenue ramp."
        )
