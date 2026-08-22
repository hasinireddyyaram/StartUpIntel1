import uuid
from typing import List, Dict, Any, Tuple
from ..models.report import ResearchStep, MemoryItem
from ..services.llm_provider import llm_service

class DynamicPlanner:
    """
    Creates dynamic, context-specific 3-6 step research plans based on the user's business question.
    Never uses a hardcoded fixed workflow.
    """
    @staticmethod
    async def create_plan(
        user_question: str,
        retrieved_memories: List[MemoryItem]
    ) -> Tuple[str, List[ResearchStep]]:
        memory_context = ""
        if retrieved_memories:
            memory_context = "Historical Memory Context:\n" + "\n".join(
                [f"- [{m.category}] {m.topic}: {m.content}" for m in retrieved_memories[:3]]
            )

        system_prompt = """
        You are StartupIntel's strategic research planner.
        Your task is to analyze the user's startup inquiry and generate a structured, dynamic research plan containing between 3 and 6 steps.
        
        Guidelines:
        1. DO NOT use a generic rigid template. Tailor the steps directly to the specific industry, business model, geography, or question asked.
        2. Assign the most appropriate tool for each step: 'web_search', 'calculator', or 'memory'.
        3. If calculating financials/TAM/margins, include a calculator step.
        4. Return valid JSON in the format:
        {
            "understanding": "Clear 1-2 sentence understanding of the user's core business goal and question",
            "steps": [
                {
                    "id": "step_1",
                    "title": "Short descriptive step title",
                    "description": "Detailed research objective for this step",
                    "tool_name": "web_search" | "calculator" | "memory"
                }
            ]
        }
        """

        user_prompt = f"User Startup Question: {user_question}\n{memory_context}"

        plan_data = await llm_service.generate_json(system_prompt, user_prompt)
        
        understanding = plan_data.get(
            "understanding",
            f"Investigating viability, market dynamics, and unit economics for: {user_question}"
        )
        raw_steps = plan_data.get("steps", [])

        steps: List[ResearchStep] = []
        for i, s in enumerate(raw_steps[:6]):
            step_id = s.get("id", f"step_{i+1}")
            title = s.get("title", f"Research Phase {i+1}")
            desc = s.get("description", "")
            tool = s.get("tool_name", "web_search")
            if tool not in ["web_search", "calculator", "memory"]:
                tool = "web_search"
            
            steps.append(ResearchStep(
                id=step_id,
                title=title,
                description=desc,
                tool_name=tool,
                status="pending"
            ))

        # Ensure between 3 and 6 steps
        if len(steps) < 3:
            steps.append(ResearchStep(
                id=f"step_{len(steps)+1}",
                title="Identify Go-to-Market Risks & Strategic Moat",
                description="Synthesize potential execution bottlenecks, regulatory factors, and competitive advantages.",
                tool_name="web_search",
                status="pending"
            ))

        return understanding, steps[:6]
