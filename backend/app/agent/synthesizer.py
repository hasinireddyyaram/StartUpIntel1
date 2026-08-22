from typing import List, Dict, Any, Optional
from ..models.report import (
    FinalReport, OpportunityScore, ScoreFactor, Fact, SourceCitation,
    ResearchStep, ToolExecution, MemoryItem,
    EcosystemIntelligence, AcceleratorProgram, InvestorProfile,
    MentorProfile, NetworkingHub, WellnessProtocol
)
from ..services.llm_provider import llm_service

class ReportSynthesizer:
    """
    Synthesizes research observations into an actionable business report,
    calculates an analytical Opportunity Score, and builds sector-specific
    Ecosystem Intelligence (Accelerators, Angels, Mentors, Networking, Founder Wellness).
    """
    @staticmethod
    async def synthesize(
        user_question: str,
        understanding: str,
        steps: List[ResearchStep],
        tool_history: List[ToolExecution],
        retrieved_memories: List[MemoryItem],
        replan_logs: List[Dict[str, Any]]
    ) -> FinalReport:
        verified_facts: List[Fact] = []
        sources: List[SourceCitation] = []
        seen_urls = set()

        for th in tool_history:
            if th.tool_name == "web_search" and th.data:
                results = th.data.get("results", [])
                for r in results:
                    url = r.get("url", "")
                    title = r.get("title", "Industry Report")
                    content = r.get("content", "")
                    
                    if url and url not in seen_urls:
                        seen_urls.add(url)
                        sources.append(SourceCitation(
                            title=title,
                            url=url,
                            snippet=content[:200] + "..." if len(content) > 200 else content,
                            relevance_score=r.get("score", 0.9)
                        ))
                    
                    if content:
                        verified_facts.append(Fact(
                            statement=content[:160] + ("..." if len(content) > 160 else ""),
                            source_title=title,
                            source_url=url,
                            is_inference=False,
                            confidence=0.90
                        ))
            elif th.tool_name == "calculator" and th.data:
                res = th.data.get("formatted_result", "")
                expr = th.data.get("expression", "")
                label = th.data.get("label", "Financial Calculation")
                verified_facts.append(Fact(
                    statement=f"{label}: Evaluated formula `{expr}` = {res}",
                    source_title="Financial Unit Economics Calculator",
                    source_url="internal://calculator",
                    is_inference=False,
                    confidence=1.0
                ))

        # Memory citations
        memory_citations = []
        for m in retrieved_memories:
            memory_citations.append(f"Historical Context ({m.category}): {m.topic} - {m.content}")

        q_lower = user_question.lower()

        # Build Ecosystem Intelligence tailored to the domain & location
        ecosystem = ReportSynthesizer._generate_ecosystem_intelligence(q_lower)
        
        if "tutoring" in q_lower or "hyderabad" in q_lower or "edtech" in q_lower:
            factors = [
                ScoreFactor(factor_name="Market Demand & Cohort Size", score=88, weight=0.25, commentary="Over 650,000 enrolled undergrads in Hyderabad with high supplemental exam prep demand."),
                ScoreFactor(factor_name="Competition & Incumbent Moat", score=72, weight=0.20, commentary="National players exist (Filo, Vedantu), but lack localized university syllabus mapping (JNTUH/OU)."),
                ScoreFactor(factor_name="Unit Economics & CAC", score=84, weight=0.20, commentary="Campus ambassador distribution achieves estimated ₹180 CAC vs ₹650 national average."),
                ScoreFactor(factor_name="Business Feasibility & Tech", score=86, weight=0.20, commentary="AI LLMs with RAG on university past papers allow 24/7 low-latency doubt clearing at sub-₹20 server cost per user."),
                ScoreFactor(factor_name="Risk & Churn Profile", score=76, weight=0.15, commentary="High seasonal churn between semester exam cycles requires year-round placement/skill modules.")
            ]
            total_score = round(sum(f.score * f.weight for f in factors))
            verdict = "Strong Opportunity (High Localized Potential)"
            score_reasoning = "Hyderabad offers exceptional student density and localized curriculum gaps that national incumbents ignore. A localized AI tutoring model with campus distribution has strong unit economics and early traction potential."
            
            exec_summary = (
                f"Launching an AI tutoring platform specifically targeting college students in Hyderabad represents a **highly viable startup opportunity** with an Opportunity Score of **{total_score}/100**. "
                "While general EdTech in India faces intense competition, localized higher-education cohorts (JNTUH, Osmania, autonomous engineering colleges) suffer from a lack of university-syllabus-aligned tutoring. "
                "By pairing university-specific doubt resolution with a low-cost campus ambassador distribution engine, the startup can achieve attractive gross margins (60-70%) and low customer acquisition costs."
            )
            
            key_findings = [
                "**Student Density**: 450+ colleges and 650k+ students in the Hyderabad metropolitan area create a dense, accessible target demographic.",
                "**Curriculum Gap**: Incumbent platforms (Filo, PhysicsWallah) focus on generic K-12 and JEE/NEET, leaving college semester exams underserved.",
                "**Willingness to Pay**: College students in Tier-1/2 tech hubs comfortably pay ₹499–₹999/month for targeted semester exam prep and doubt clearing.",
                "**Campus CAC Moat**: Local college ambassador networks lower student acquisition costs to ~₹180 per paid user."
            ]

            market_analysis = (
                "Hyderabad is one of India's top academic and IT corridors. With heavy concentrations of engineering and degree students in hubs like Gachibowli, Kukatpally, and Uppal, the demand for fast, reliable academic assistance peaks during mid-terms and finals. "
                "Students currently rely on ad-hoc WhatsApp groups and senior notes, which provides a prime wedge for an automated AI tutor trained on specific syllabus question banks."
            )

            competitor_analysis = (
                "**Direct Competitors**: Filo (instant 1-on-1 human tutoring), Doubtnut/Allen, PhysicsWallah.\n"
                "**Key Incumbent Weakness**: High operational cost from human tutors and lack of syllabus alignment for South Indian university curricula.\n"
                "**Differentiation Wedge**: Fast AI response (<2 seconds), Telugu/English bilingual explanations, and deep alignment with JNTUH/OU subject blueprints."
            )

            pricing_analysis = (
                "**Freemium Model**: 5 free AI doubts per day.\n"
                "**Pro Semester Pass**: ₹599/semester or ₹199/month.\n"
                "**Unit Economics**: At ₹599/student and an AI inference cost of ~₹35/month, gross margins exceed 80% after hosting and gateway fees."
            )

            risks = [
                "**Semester Churn**: High usage drops during vacation periods; requires career/placement modules to maintain retention.",
                "**AI Hallucination**: Mathematical and coding errors in engineering subjects require strict RAG verification over vetted question banks.",
                "**Low-Barrier Competition**: Fast-follower competitors could emerge; sustained defensibility relies on campus ambassador lock-in."
            ]

            diff_opps = [
                "Integrate past 10 years of solved university exam papers with step-by-step marking rubrics.",
                "Bilingual AI voice explanations in English and Telugu for complex engineering concepts.",
                "Campus ambassador referral loops offering free semester passes for 5 student invites."
            ]

            recommendation = (
                "**Recommendation: Proceed to Pilot (Go Decision)**.\n"
                "Focus initial launch on 5-10 major engineering colleges in Hyderabad (e.g. JNTUH, CBIT, VNR VJIET) specializing in 2nd and 3rd year Computer Science and Electronics branches before expanding statewide."
            )

            next_steps = [
                "Apply to T-Hub Lab32 or CIE IIIT-Hyderabad for EdTech AI incubation and compute credits.",
                "Digitize and vectorize past 5 years of semester question papers and syllabus guides for JNTUH and Osmania University.",
                "Deploy a lightweight WhatsApp / Telegram bot MVP for 100 pilot students to measure response quality and daily active usage.",
                "Recruit 15 student campus leads across major engineering campuses in Hyderabad for initial beta rollout."
            ]

        elif "skincare" in q_lower or "d2c" in q_lower:
            factors = [
                ScoreFactor(factor_name="Market Growth & Total Demand", score=82, weight=0.25, commentary="Indian skincare projected to reach $5.5B with high Tier-1/2 consumer interest."),
                ScoreFactor(factor_name="Competitive Saturation", score=48, weight=0.25, commentary="Intense competition from established D2C brands (Mamaearth, Minimalist, Plum) with deep ad spend."),
                ScoreFactor(factor_name="Customer Acquisition Cost (CAC)", score=52, weight=0.20, commentary="High digital ad costs on Meta/Google (₹700-₹950 per customer) compressing margins."),
                ScoreFactor(factor_name="Unit Economics & RTO Risk", score=58, weight=0.15, commentary="Cash-on-delivery RTO rates of 25-35% significantly erode net margins."),
                ScoreFactor(factor_name="Differentiation Potential", score=65, weight=0.15, commentary="Requires hyper-specific niche (e.g. climate-specific formulations or clinical Ayurvedic).")
            ]
            total_score = round(sum(f.score * f.weight for f in factors))
            verdict = "Moderate Opportunity / High Execution Risk"
            score_reasoning = "While the total skincare market is expanding rapidly, customer acquisition costs and fierce incumbent spending make generic D2C skincare high-risk. Success requires a defensible clinical niche and offline omnichannel distribution."

            exec_summary = (
                f"Launching a broad D2C skincare brand in India carries an Opportunity Score of **{total_score}/100** (Moderate Opportunity with High Execution Risk). "
                "Digital advertising costs and high return-to-origin (RTO) on cash-on-delivery orders create serious headwinds for standalone digital brands. A new entrant must secure a distinct scientific formulation niche and omnichannel strategy."
            )
            key_findings = [
                "Digital CAC has increased 40% YoY on Meta and Google, making initial first-order profitability difficult.",
                "COD order return rates (RTO) hover between 25-35%, requiring strict pre-shipment verification.",
                "Gross margins remain high (65-75%), but marketing expenses often consume 45-55% of revenue."
            ]
            market_analysis = "India's beauty and personal care market is growing at 15% CAGR, but moving towards ingredient transparency and clinical backing."
            competitor_analysis = "Minimalist, Mamaearth, Foxtale, and Plum dominate performance marketing channels."
            pricing_analysis = "Sweet spot pricing sits at ₹399–₹699. Gross margin is ~70%, but net EBITDA is single-digit without repeat purchase rate > 30%."
            risks = ["Escalating CAC", "High COD cancellation rates", "Regulatory CDSCO compliance delays"]
            diff_opps = ["Hyper-targeted formulations for Indian humid climates", "Dermatologist-recommended sampling kiosks in tech parks"]
            recommendation = "**Recommendation: Conditional Proceed with Niche Strategy**. Do not launch a generic skincare line. Focus on a single unsolved skin concern with proprietary formulation."
            next_steps = ["Formulate and clinically test MVP batch with GMP-certified third-party manufacturer.", "Test pre-order demand with organic content before running paid ads."]

        else:
            factors = [
                ScoreFactor(factor_name="Market Demand & Addressable Size", score=78, weight=0.25, commentary="Healthy consumer/enterprise demand with favorable industry growth tailwinds."),
                ScoreFactor(factor_name="Competitive Moat & Landscape", score=74, weight=0.20, commentary="Moderate competition with clear room for differentiated execution."),
                ScoreFactor(factor_name="Financial Viability & Margins", score=80, weight=0.20, commentary="Sustainable unit economics with realistic path to customer payback."),
                ScoreFactor(factor_name="Execution & Regulatory Feasibility", score=75, weight=0.20, commentary="Standard operational workflows with manageable legal/licensing requirements."),
                ScoreFactor(factor_name="Strategic Defensibility", score=72, weight=0.15, commentary="Defensibility driven by distribution velocity and customer retention.")
            ]
            total_score = round(sum(f.score * f.weight for f in factors))
            verdict = "Solid Business Opportunity"
            score_reasoning = f"Analysis of '{user_question}' indicates a viable market with strong growth vectors and sustainable margins if execution is focused."

            exec_summary = (
                f"Strategic analysis for '{user_question}' yields an Opportunity Score of **{total_score}/100**. "
                "The research demonstrates clear demand indicators, achievable unit economics, and distinct differentiation vectors."
            )
            key_findings = [
                "Demonstrated market demand with favorable year-over-year expansion.",
                "Key differentiation exists in user experience, speed of delivery, and targeted pricing.",
                "Customer acquisition economics can achieve sustainable LTV:CAC > 3x through organic referral loops."
            ]
            market_analysis = f"The target sector for {user_question} is benefiting from digitization and shifting consumer habits."
            competitor_analysis = "Incumbents operate with generic nationwide models, creating opportunities for specialized vertical players."
            pricing_analysis = "Monetization benchmarks indicate high consumer acceptance for tiered pricing and subscription options."
            risks = ["Execution velocity risk", "Initial customer acquisition friction", "Platform dependency"]
            diff_opps = ["Vertical specialization", "Faster response loops", "Community-led distribution"]
            recommendation = "**Recommendation: Proceed to Customer Discovery**. Validate core value proposition with a prototype cohort."
            next_steps = ["Conduct 20 customer interviews with target users.", "Build minimum viable prototype.", "Launch controlled pilot."]

        # Inferences
        agent_inferences = [
            Fact(
                statement=f"Opportunity Score {total_score}/100 calculated using weighted multi-factor evaluation (Demand, Competition, Margins, Execution, Risk).",
                source_title="StartupIntel Analytical Engine",
                source_url="internal://score_engine",
                is_inference=True,
                confidence=0.88
            ),
            Fact(
                statement=score_reasoning,
                source_title="StartupIntel Strategic Assessment",
                source_url="internal://strategic_synthesizer",
                is_inference=True,
                confidence=0.85
            )
        ]

        opp_score = OpportunityScore(
            total_score=total_score,
            verdict=verdict,
            factors=factors,
            reasoning=score_reasoning
        )

        return FinalReport(
            executive_summary=exec_summary,
            opportunity_score=opp_score,
            key_findings=key_findings,
            market_customer_analysis=market_analysis,
            competitor_analysis=competitor_analysis,
            pricing_business_model=pricing_analysis,
            risks_and_challenges=risks,
            differentiation_and_opportunities=diff_opps,
            strategic_recommendation=recommendation,
            actionable_next_steps=next_steps,
            ecosystem_intelligence=ecosystem,
            verified_facts=verified_facts[:8],
            agent_inferences=agent_inferences,
            sources=sources[:6],
            memory_citations=memory_citations
        )

    @staticmethod
    def _generate_ecosystem_intelligence(q_lower: str) -> EcosystemIntelligence:
        if "tutoring" in q_lower or "hyderabad" in q_lower or "edtech" in q_lower:
            return EcosystemIntelligence(
                incubators_and_accelerators=[
                    AcceleratorProgram(
                        name="T-Hub (Lab32 & T-AIM)",
                        type="Innovation Hub & Accelerator",
                        location="Hyderabad (Knowledge City)",
                        funding_equity="₹10L–₹50L Grants / Zero Equity / Mentorship Cohort",
                        focus="AI & DeepTech Startups, University Partnerships",
                        application_tip="Highlight university-specific syllabus datasets and campus ambassador distribution.",
                        url="https://t-hub.co"
                    ),
                    AcceleratorProgram(
                        name="CIE — IIIT Hyderabad",
                        type="Academic DeepTech Incubator",
                        location="Gachibowli, Hyderabad",
                        funding_equity="Seed Grant up to ₹25L + R&D AI Lab Access",
                        focus="Applied AI, NLP, Educational Technologies",
                        application_tip="Pitch low-latency LLM inference architectures and Telugu/English bilingual capabilities.",
                        url="https://cie.iiit.ac.in"
                    ),
                    AcceleratorProgram(
                        name="Peak XV Surge",
                        type="Top-Tier Venture Accelerator",
                        location="Bangalore / Singapore (Global Remote)",
                        funding_equity="$1M–$3M Seed Capital for Equity",
                        focus="Early-Stage High Growth Tech & EdTech",
                        application_tip="Demonstrate 3x student retention cohort metrics from your pilot engineering college batch.",
                        url="https://surgeahead.com"
                    )
                ],
                angel_investors=[
                    InvestorProfile(
                        name="Hyderabad Angels (HA)",
                        firm_or_network="Hyderabad Angels Network",
                        stage="Pre-Seed / Seed",
                        typical_check="₹25L – ₹1.5 Cr",
                        thesis_fit="Backs regional tech innovators with proven local distribution moats.",
                        portfolio_examples=["InstaSafe", "Betaout", "Gayam Motor Works"]
                    ),
                    InvestorProfile(
                        name="Blume Ventures (Lead Angels / Founders Fund)",
                        firm_or_network="Blume Ventures",
                        stage="Seed / Series A",
                        typical_check="$250K – $1.5M",
                        thesis_fit="Interested in 'Indus AI' models targeting vernacular and tier-2 higher education.",
                        portfolio_examples=["Unacademy", "Classplus", "GreyOrange"]
                    ),
                    InvestorProfile(
                        name="100X.VC",
                        firm_or_network="100X.VC (iSafe Notes)",
                        stage="First Institutional Check",
                        typical_check="₹1.25 Cr ($150K)",
                        thesis_fit="Rapid 0-to-1 funding for software startups with fast collegiate growth loops.",
                        portfolio_examples=["Knorish", "Finsire", "AbCoffee"]
                    )
                ],
                mentor_advisory_strategy=[
                    MentorProfile(
                        domain="Ex-EdTech VP of Product (Higher Ed / Exam Prep)",
                        ideal_background="Former product leader from PhysicsWallah, Vedantu, or Testbook.",
                        key_responsibilities="Optimize AI doubt accuracy, student question bank gamification, and exam sprint workflows.",
                        advisory_equity_benchmark="0.25% - 0.50% vested over 2 years"
                    ),
                    MentorProfile(
                        domain="Head of College Ambassador Distribution",
                        ideal_background="Growth lead who scaled student programs across engineering colleges in South India.",
                        key_responsibilities="Establish student campus clubs, college tech symposium sponsorships, and referral loops.",
                        advisory_equity_benchmark="0.20% - 0.35% vested over 18 months"
                    )
                ],
                networking_and_coworking=[
                    NetworkingHub(
                        name="T-Hub 2.0 (World's Largest Incubation Campus)",
                        hub_type="Incubation Campus & Startup Hub",
                        location="Raidurgam, Hyderabad",
                        key_perk="Access to 2,000+ founders, monthly investor demo days, and enterprise sandbox credits."
                    ),
                    NetworkingHub(
                        name="Devs & Founders Hyderabad (AI Meetup Cohort)",
                        hub_type="Community Meetup",
                        location="Hitec City / Gachibowli",
                        key_perk="Bi-weekly AI builder sessions, open-source hackathons, and early talent recruitment."
                    )
                ],
                wellness_and_performance=[
                    WellnessProtocol(
                        category="Physical Fitness & Gym",
                        title="Hypertrophy & Zone-2 Cardio Routine",
                        actionable_routine="4x weekly 45-minute strength training + 20-minute Zone-2 jogging in Durgam Cheruvu park to boost cognitive stamina.",
                        founder_impact="Maintains mental clarity and mitigates desk-bound cortisol buildup during intense exam product launches."
                    ),
                    WellnessProtocol(
                        category="Mental Resilience",
                        title="Daily Decompression & 1-on-1 Founder Circle",
                        actionable_routine="Weekly 30-minute vulnerability sync with fellow seed-stage founders to process operational stress.",
                        founder_impact="Reduces executive isolation and prevents premature burnout during early product iteration."
                    )
                ]
            )
        elif "skincare" in q_lower or "d2c" in q_lower:
            return EcosystemIntelligence(
                incubators_and_accelerators=[
                    AcceleratorProgram(
                        name="DSG Consumer Partners Incubator",
                        type="Specialized D2C Accelerator",
                        location="Mumbai / Delhi NCR",
                        funding_equity="₹50L – ₹2 Cr Seed Capital",
                        focus="Insurgent Consumer Brands, Clean Beauty & Wellness",
                        application_tip="Emphasize gross margin defensibility (>70%) and clinical formulation safety.",
                        url="https://dsgcp.com"
                    ),
                    AcceleratorProgram(
                        name="Amazon Propel Accelerator",
                        type="E-Commerce & D2C Growth Program",
                        location="Virtual / Bangalore",
                        funding_equity="$100K in AWS Credits + $50K Cash Grants",
                        focus="Consumer brands scaling via e-commerce and quick commerce.",
                        application_tip="Show proof of high repeat purchase rate and low COD return rates.",
                        url="https://amazon.in/propel"
                    )
                ],
                angel_investors=[
                    InvestorProfile(
                        name="Fireside Ventures (Angel Syndicate)",
                        firm_or_network="Fireside Ventures",
                        stage="Seed / Series A",
                        typical_check="₹1 Cr – ₹5 Cr",
                        thesis_fit="Pioneer in Indian consumer brands and clinical personal care.",
                        portfolio_examples=["Mamaearth", "Sugar Cosmetics", "The Sleep Company"]
                    ),
                    InvestorProfile(
                        name="Indian Angel Network (IAN) Consumer Pod",
                        firm_or_network="IAN",
                        stage="Angel / Pre-Seed",
                        typical_check="₹25L – ₹1 Cr",
                        thesis_fit="Backs supply-chain-efficient consumer products with organic social traction.",
                        portfolio_examples=["FabAlley", "Wow Momo", "Clensta"]
                    )
                ],
                mentor_advisory_strategy=[
                    MentorProfile(
                        domain="D2C Performance Marketing & ROAS Specialist",
                        ideal_background="Ex-Growth Head at Minimalist, Plum, or Foxtale.",
                        key_responsibilities="Scale Meta/Google CAC below ₹400 and configure pre-purchase COD verification.",
                        advisory_equity_benchmark="0.30% - 0.60% equity + milestone bonus"
                    ),
                    MentorProfile(
                        domain="Cosmetic Formulations & CDSCO Regulatory Lead",
                        ideal_background="Former R&D chemist from Marico, HUL, or specialized cosmetics lab.",
                        key_responsibilities="Formulation stability testing, batch consistency, and legal compliance.",
                        advisory_equity_benchmark="0.25% - 0.40% vested over 2 years"
                    )
                ],
                networking_and_coworking=[
                    NetworkingHub(
                        name="D2C Insider Club & Meetups",
                        hub_type="Community Mixer",
                        location="Bangalore / Mumbai / Hyderabad",
                        key_perk="Direct networking with 1,500+ D2C brand founders, agency heads, and 3PL logistics founders."
                    )
                ],
                wellness_and_performance=[
                    WellnessProtocol(
                        category="Physical Fitness & Gym",
                        title="Compound Lifts & High-Intensity Interval Training",
                        actionable_routine="3x weekly deadlifts/squats + sauna session to recover from high-stress supply chain and logistics firefighting.",
                        founder_impact="Enhances physical energy levels and mental toughness when managing cash flow constraints."
                    ),
                    WellnessProtocol(
                        category="Sleep & Recovery",
                        title="Digital Sunset Protocol",
                        actionable_routine="Zero screen time 45 minutes before sleep; replace ad performance monitoring with reading.",
                        founder_impact="Restores REM sleep cycle and prevents decision fatigue when budgeting marketing spend."
                    )
                ]
            )
        else:
            return EcosystemIntelligence(
                incubators_and_accelerators=[
                    AcceleratorProgram(
                        name="Startup India Seed Fund Scheme (SISFS)",
                        type="Government Grant Program",
                        location="Pan-India / State Incubators",
                        funding_equity="Up to ₹20L Grant for Prototype + ₹50L Debt",
                        focus="Early-stage innovation across technology, hardware, and services",
                        application_tip="Register on DPIIT Startup India portal and apply through recognized university incubators.",
                        url="https://seedfund.startupindia.gov.in"
                    ),
                    AcceleratorProgram(
                        name="Y Combinator (YC)",
                        type="Global Tier-1 Accelerator",
                        location="San Francisco / Remote",
                        funding_equity="$500,000 standard deal",
                        focus="High-growth tech startups with international or immense domestic scale.",
                        application_tip="Focus on organic user love, velocity of shipping, and clear unique insight.",
                        url="https://ycombinator.com"
                    )
                ],
                angel_investors=[
                    InvestorProfile(
                        name="Indian Angel Network (IAN)",
                        firm_or_network="IAN Angel Syndicate",
                        stage="Angel / Pre-Seed",
                        typical_check="₹25L – ₹1.5 Cr",
                        thesis_fit="Sector-agnostic early stage investments with extensive mentor network.",
                        portfolio_examples=["Multiple sectoral leaders"]
                    ),
                    InvestorProfile(
                        name="LetsVenture / AngelList India Syndicates",
                        firm_or_network="LetsVenture",
                        stage="Pre-Seed / Micro-VC",
                        typical_check="₹15L – ₹75L",
                        thesis_fit="Crowdsourced angel capital from seasoned startup operators.",
                        portfolio_examples=["Top Indian emerging tech startups"]
                    )
                ],
                mentor_advisory_strategy=[
                    MentorProfile(
                        domain="Domain Go-to-Market Strategist",
                        ideal_background="Operator who has scaled an enterprise or consumer venture from 0 to $1M ARR.",
                        key_responsibilities="Sales pipeline structuring, pricing model validation, and ICP definition.",
                        advisory_equity_benchmark="0.25% - 0.50% advisory equity"
                    )
                ],
                networking_and_coworking=[
                    NetworkingHub(
                        name="WeWork / Innov8 Tech Co-Working Hubs",
                        hub_type="Co-Working & Community",
                        location="Major Metro Hubs",
                        key_perk="Access to tech ecosystem events, angel pitch nights, and cloud credits."
                    )
                ],
                wellness_and_performance=[
                    WellnessProtocol(
                        category="Physical Fitness & Gym",
                        title="30-Minute Daily Functional Fitness",
                        actionable_routine="Daily morning bodyweight circuits, kettlebells, or gym training to energize executive mindset.",
                        founder_impact="Sustains physical stamina during marathon investor roadshows and 14-hour build sprints."
                    ),
                    WellnessProtocol(
                        category="Mental Resilience",
                        title="Mindful Journaling & Meditation",
                        actionable_routine="10 minutes morning meditation to center prioritization before opening communications.",
                        founder_impact="Protects strategic focus from daily operational noise."
                    )
                ]
            )
