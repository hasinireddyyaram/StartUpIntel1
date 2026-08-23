from typing import Dict, Any, List
from ..models.api import AdvisorChatResponse
from ..services.llm_provider import llm_service

class AdvisorService:
    @staticmethod
    async def analyze_founder_query(
        question: str,
        startup_context: str = ""
    ) -> AdvisorChatResponse:
        q_lower = question.lower()
        ctx_lower = (startup_context or "").lower()

        # Build prompt for LLM or heuristic fallback
        system_prompt = """
        You are StartupIntel's Lead Startup Architect and Decision Advisor.
        Your job is to answer founder queries with rigorous, candid, and evidence-grounded strategic guidance.
        
        Evaluate the startup inquiry using:
        1. Problem severity (Is it a hair-on-fire pain point?)
        2. Target customer readiness & willingness to pay
        3. Existing alternatives & competitive crowdedness
        4. Market timing (Too early, just right, or too late?)
        5. Differentiation wedge & defensibility
        6. Technical feasibility & regulatory compliance
        7. Capital efficiency & cost to validate
        
        Assign one of these precise decision verdicts:
        - "BUILD NOW" (Strong demand, clear timing, defensible wedge)
        - "VALIDATE FIRST" (Good concept, but requires customer commitment/pre-orders before code)
        - "BUILD A SMALL MVP" (High technical feasibility, low cost to test with 50 pilot users)
        - "WAIT / MONITOR" (Market timing immature or waiting on prerequisite infrastructure)
        - "HIGH REGULATORY RISK" (Heavy licensing, legal barriers, or compliance hurdles)
        - "CROWDED MARKET" (Fierce incumbent dominance, needs distinct distribution moat)
        - "NEEDS STRONG DIFFERENTIATION" (Value proposition too generic)
        
        Return valid JSON in this structure:
        {
            "decision": "VALIDATE FIRST",
            "badge_color": "emerald" | "blue" | "purple" | "amber" | "rose",
            "answer": "Clear, direct, and actionable advice addressing the founder's specific question.",
            "why_explanation": "In-depth strategic reasoning behind the verdict.",
            "key_considerations": ["Point 1", "Point 2", "Point 3"],
            "suggested_questions": ["Follow up 1", "Follow up 2", "Follow up 3"]
        }
        """

        user_prompt = f"Founder Question: {question}\nStartup Context: {startup_context}"
        
        try:
            res = await llm_service.generate_json(system_prompt, user_prompt)
            if "decision" in res and "answer" in res:
                return AdvisorChatResponse(
                    decision=res.get("decision", "BUILD A SMALL MVP"),
                    badge_color=res.get("badge_color", "emerald"),
                    answer=res.get("answer", ""),
                    why_explanation=res.get("why_explanation", ""),
                    key_considerations=res.get("key_considerations", []),
                    suggested_questions=res.get("suggested_questions", [])
                )
        except Exception:
            pass

        # Resilient domain-aware analytical fallback
        return AdvisorService._heuristic_advisory(q_lower, ctx_lower, question)

    @staticmethod
    def _heuristic_advisory(q_lower: str, ctx_lower: str, raw_question: str) -> AdvisorChatResponse:
        if "patent" in q_lower or "ip" in q_lower or "protect" in q_lower:
            return AdvisorChatResponse(
                decision="VALIDATE FIRST",
                badge_color="amber",
                answer="For pure software and AI applications in India, Section 3(k) of the Patent Act generally excludes computer programs per se. Your immediate defensibility will come from Proprietary University Syllabus Datasets (Trade Secrets), Registered Trademark on brand name, and fast campus distribution velocity rather than software patents.",
                why_explanation="Patent prosecution takes 2–4 years and costs ₹1L–₹3L. Pre-seed startups survive on execution speed and customer lock-in. File trademarks for brand identity and use confidentiality NDAs with early engineering hires.",
                key_considerations=[
                    "Trademark your brand name and logo in Class 41 (Education) and Class 42 (Software SaaS).",
                    "Maintain strict Git commit logs and IP assignment agreements with all co-founders and interns.",
                    "Consult a registered patent agent only if building novel hardware or proprietary machine learning algorithms that demonstrate technical effect."
                ],
                suggested_questions=[
                    "What trademark classes should I register under?",
                    "Do I need government approval before launching the MVP?",
                    "How much should I spend on legal setup?"
                ]
            )
        elif "government" in q_lower or "approval" in q_lower or "license" in q_lower or "gst" in q_lower:
            return AdvisorChatResponse(
                decision="BUILD A SMALL MVP",
                badge_color="blue",
                answer="You do NOT need complex regulatory approvals to launch an initial pilot. You can test your WhatsApp bot / web MVP as an unregistered project or Proprietorship initially, and incorporate a Private Limited company once you cross initial traction.",
                why_explanation="Under Indian law, early customer discovery and unpaid beta testing require minimal compliance. Register for Startup India DPIIT and GST once paid student transactions begin to access Section 80-IAC tax exemptions and SISFS seed grants.",
                key_considerations=[
                    "Ensure Consumer Protection (E-Commerce) Rules and clear Refund Policies are displayed.",
                    "Comply with India's Digital Personal Data Protection (DPDP) Act 2023 regarding student contact data.",
                    "Apply for MSME Udyam registration immediately upon incorporation (100% free and instantaneous online)."
                ],
                suggested_questions=[
                    "What documents are needed for Startup India recognition?",
                    "Should I incorporate as Private Limited or LLP?",
                    "What website policies are mandatory?"
                ]
            )
        elif "crowded" in q_lower or "competitor" in q_lower or "competition" in q_lower:
            return AdvisorChatResponse(
                decision="NEEDS STRONG DIFFERENTIATION",
                badge_color="purple",
                answer="While national EdTech is crowded with giants (Filo, PhysicsWallah, Vedantu), the local university college exam niche (JNTUH, Osmania, BITS) is completely vacant because large players cannot afford to tailor content to specific regional college syllabi.",
                why_explanation="Big incumbents focus on standardized national tests (JEE, NEET, UPSC). College students struggle with semester exams with specific marking schemes. Your wedge is hyper-localized curriculum mastery.",
                key_considerations=[
                    "Do not market as a 'generic AI tutor'—position as 'The JNTU Semester Exam AI Wingman'.",
                    "Index past 10 years of solved question papers for the top 5 engineering branches.",
                    "Build peer referral loops inside campus WhatsApp groups."
                ],
                suggested_questions=[
                    "What pricing model should I charge students?",
                    "How can I acquire the first 500 college students?",
                    "Is this startup idea too early or just right?"
                ]
            )
        elif "too early" in q_lower or "timing" in q_lower or "build now" in q_lower:
            return AdvisorChatResponse(
                decision="BUILD NOW",
                badge_color="emerald",
                answer="The timing is optimal. Inference costs for high-reasoning LLMs have dropped 85% over the past 18 months, enabling real-time doubt resolution at sub-₹20 monthly server cost per active user, while 5G campus mobile adoption is near 100%.",
                why_explanation="Students already use ChatGPT for homework, but generic models lack university syllabus blueprints and hallucinate on regional university marking rubrics. Building the specialized vertical RAG wrapper now secures the campus distribution moat.",
                key_considerations=[
                    "Launch a 2-week pilot with 50 students before mid-term exams.",
                    "Measure Daily Active Usage (DAU) and doubt resolution satisfaction (>85% target).",
                    "Verify student willingness to pay ₹199/month or ₹599/semester pass."
                ],
                suggested_questions=[
                    "What should I validate before spending money?",
                    "Who are the best angel investors in Hyderabad?",
                    "What is the estimated first-year startup cost?"
                ]
            )
        else:
            return AdvisorChatResponse(
                decision="VALIDATE FIRST",
                badge_color="emerald",
                answer=f"For '{raw_question}': Focus on validating customer demand and willing-to-pay economics before building complex infrastructure. A prototype tested with 50 target users will give you the exact signals needed to scale.",
                why_explanation="Startups fail predominantly from building something customers don't desperately want, rather than technical execution failure. Early customer validation de-risks capital allocation.",
                key_considerations=[
                    "Interview 15 target users about their current workarounds and pain severity.",
                    "Test a manual or no-code concierge MVP before committing full engineering budget.",
                    "Secure Startup India recognition to leverage government seed fund grants."
                ],
                suggested_questions=[
                    "Should I build this now or validate first?",
                    "What government registrations do I need?",
                    "What are the biggest risks in this industry?"
                ]
            )
