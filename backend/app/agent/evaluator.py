from typing import Dict, Any, List, Optional
from ..models.report import ConfidenceCheck, ResearchStep
from ..services.llm_provider import llm_service

class EvidenceEvaluator:
    """
    Assesses factual confidence and triggers autonomous re-planning when evidence is insufficient or missing.
    """
    @staticmethod
    async def evaluate_step_evidence(
        step: ResearchStep,
        tool_name: str,
        tool_output: Dict[str, Any],
        replan_count: int,
        max_replans: int = 2
    ) -> ConfidenceCheck:
        # Check for tool errors
        if tool_output.get("status") == "error" or not tool_output:
            if replan_count < max_replans:
                return ConfidenceCheck(
                    score=0.35,
                    evidence_quality="Low",
                    coverage_score=0.4,
                    missing_aspects=["Valid tool execution response"],
                    needs_replan=True,
                    replan_reason=f"Tool '{tool_name}' encountered an error or yielded empty results.",
                    suggested_strategy=f"Reformulating search keywords to query alternative industry datasets."
                )

        # Check search result count and content depth
        if tool_name == "web_search":
            results = tool_output.get("results", [])
            if not results:
                if replan_count < max_replans:
                    return ConfidenceCheck(
                        score=0.30,
                        evidence_quality="Insufficient",
                        coverage_score=0.2,
                        missing_aspects=["Primary market data"],
                        needs_replan=True,
                        replan_reason="Zero relevant sources returned for the initial search query.",
                        suggested_strategy="Broadening search parameters to include adjacent market categories."
                    )
            
            # Check for specific pricing or competitor depth if in step title
            title_lower = step.title.lower()
            combined_text = " ".join([r.get("content", "") for r in results]).lower()

            if "pricing" in title_lower or "economics" in title_lower or "cost" in title_lower:
                has_numbers = any(char.isdigit() for char in combined_text) or "₹" in combined_text or "$" in combined_text
                if not has_numbers and replan_count < max_replans:
                    return ConfidenceCheck(
                        score=0.55,
                        evidence_quality="Medium-Low",
                        coverage_score=0.5,
                        missing_aspects=["Concrete pricing figures or margin metrics"],
                        needs_replan=True,
                        replan_reason="Initial results lacked specific pricing data and unit cost benchmarks.",
                        suggested_strategy="Executing targeted query focusing on subscription pricing and regional cost structures."
                    )

        # Calculator check
        if tool_name == "calculator":
            if "error" in tool_output:
                if replan_count < max_replans:
                    return ConfidenceCheck(
                        score=0.45,
                        evidence_quality="Low",
                        coverage_score=0.5,
                        missing_aspects=["Mathematical model validation"],
                        needs_replan=True,
                        replan_reason="Financial formula evaluation error.",
                        suggested_strategy="Simplifying unit economics formula."
                    )
            return ConfidenceCheck(
                score=0.90,
                evidence_quality="High",
                coverage_score=0.95,
                missing_aspects=[],
                needs_replan=False
            )

        # Default high-confidence evaluation
        return ConfidenceCheck(
            score=0.84,
            evidence_quality="High",
            coverage_score=0.88,
            missing_aspects=[],
            needs_replan=False
        )
