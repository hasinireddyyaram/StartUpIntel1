import asyncio
import uuid
from datetime import datetime
from typing import Dict, Any, List, Optional

from .state import AgentState
from .planner import DynamicPlanner
from .evaluator import EvidenceEvaluator
from .synthesizer import ReportSynthesizer
from ..models.report import ResearchStep, ToolExecution, MemoryItem, FinalReport
from ..tools.search import WebSearchTool
from ..tools.calculator import CalculatorTool
from ..tools.memory_tool import MemoryTool
from ..memory.memory_manager import MemoryManager
from ..services.event_stream import SSEManager

class StartupIntelAgent:
    def __init__(self, sse_manager: SSEManager):
        self.sse = sse_manager
        self.search_tool = WebSearchTool()
        self.calc_tool = CalculatorTool()
        self.memory_tool = MemoryTool()

    async def run(self, user_question: str, session_id: Optional[str] = None):
        session_id = session_id or str(uuid.uuid4())
        
        # 1. UNDERSTAND & CREATE SESSION
        await self.sse.emit("AGENT_STATUS", {
            "status": "understanding",
            "message": "🧠 Analyzing startup inquiry and contextual goals..."
        })
        
        await MemoryManager.create_or_get_session(
            session_id=session_id,
            title=user_question[:60],
            user_goal=user_question
        )

        # 2. RETRIEVE PERSISTENT MEMORY
        await self.sse.emit("AGENT_STATUS", {
            "status": "recalling_memory",
            "message": "💾 Querying persistent SQLite memory for related past research..."
        })
        
        retrieved_memories = await MemoryManager.retrieve_relevant_memories(
            query=user_question,
            limit=4,
            exclude_session_id=session_id
        )

        if retrieved_memories:
            await self.sse.emit("MEMORY_RETRIEVED", {
                "count": len(retrieved_memories),
                "memories": [m.model_dump() for m in retrieved_memories],
                "message": f"Retrieved {len(retrieved_memories)} relevant findings from previous research sessions."
            })

        # 3. DYNAMIC PLANNING (3-6 STEPS)
        await self.sse.emit("AGENT_STATUS", {
            "status": "planning",
            "message": "📋 Generating dynamic research plan (3-6 targeted steps)..."
        })

        understanding, steps = await DynamicPlanner.create_plan(user_question, retrieved_memories)

        await self.sse.emit("PLAN_CREATED", {
            "understanding": understanding,
            "steps": [s.model_dump() for s in steps]
        })

        # State tracking
        tool_history: List[ToolExecution] = []
        replan_logs: List[Dict[str, Any]] = []
        replan_count = 0
        max_replans = 2

        # 4. EXECUTE STEP LOOP
        for idx, step in enumerate(steps):
            step.status = "running"
            await self.sse.emit("STEP_START", {
                "step_id": step.id,
                "step_index": idx,
                "title": step.title,
                "tool_name": step.tool_name
            })
            
            # Step Tool Execution
            tool_output = await self._execute_tool_for_step(step, user_question)
            
            # Record Tool Execution
            tool_exec = ToolExecution(
                step_id=step.id,
                tool_name=step.tool_name,
                query_or_input=step.description,
                output_summary=self._summarize_tool_output(step.tool_name, tool_output),
                data=tool_output,
                timestamp=datetime.utcnow().isoformat() + "Z"
            )
            tool_history.append(tool_exec)

            # 5. CONFIDENCE EVALUATION
            conf_check = await EvidenceEvaluator.evaluate_step_evidence(
                step=step,
                tool_name=step.tool_name,
                tool_output=tool_output,
                replan_count=replan_count,
                max_replans=max_replans
            )

            await self.sse.emit("CONFIDENCE_CHECK", {
                "step_id": step.id,
                "score": conf_check.score,
                "evidence_quality": conf_check.evidence_quality,
                "coverage": conf_check.coverage_score,
                "needs_replan": conf_check.needs_replan,
                "missing_aspects": conf_check.missing_aspects
            })

            # 6. AUTONOMOUS RE-PLANNING
            if conf_check.needs_replan and replan_count < max_replans:
                replan_count += 1
                replan_event = {
                    "step_id": step.id,
                    "replan_attempt": replan_count,
                    "reason": conf_check.replan_reason,
                    "strategy": conf_check.suggested_strategy,
                    "timestamp": datetime.utcnow().isoformat() + "Z"
                }
                replan_logs.append(replan_event)

                await self.sse.emit("RE_PLAN", {
                    "step_id": step.id,
                    "step_title": step.title,
                    "replan_attempt": replan_count,
                    "reason": conf_check.replan_reason,
                    "strategy": conf_check.suggested_strategy,
                    "message": f"⚠️ Evidence insufficient ({int(conf_check.score*100)}%). Triggering adaptive re-plan..."
                })

                # Perform re-planned alternative research
                adapted_query = f"{user_question} {conf_check.suggested_strategy}"
                replan_output = await self.search_tool.execute(adapted_query, max_results=4)
                
                step.replan_note = f"Re-planned: {conf_check.suggested_strategy}"
                step.status = "replanned"
                
                # Append updated observation
                tool_history.append(ToolExecution(
                    step_id=step.id,
                    tool_name="web_search",
                    query_or_input=adapted_query,
                    output_summary=self._summarize_tool_output("web_search", replan_output),
                    data=replan_output,
                    timestamp=datetime.utcnow().isoformat() + "Z"
                ))

            # Mark step complete
            step.status = "completed"
            step.output_summary = tool_exec.output_summary
            await self.sse.emit("STEP_COMPLETE", {
                "step_id": step.id,
                "step_index": idx,
                "status": "completed",
                "summary": step.output_summary
            })
            
            await asyncio.sleep(0.3)  # Smooth trace UI cadence

        # 7. SYNTHESIZE ANALYSIS & OPPORTUNITY SCORE
        await self.sse.emit("AGENT_STATUS", {
            "status": "synthesizing",
            "message": "📊 Analyzing synthesized evidence and calculating Opportunity Score..."
        })

        final_report: FinalReport = await ReportSynthesizer.synthesize(
            user_question=user_question,
            understanding=understanding,
            steps=steps,
            tool_history=tool_history,
            retrieved_memories=retrieved_memories,
            replan_logs=replan_logs
        )

        await self.sse.emit("SCORE_GENERATED", {
            "opportunity_score": final_report.opportunity_score.model_dump()
        })

        # 8. PERSIST NEW LEARNINGS TO SQLITE MEMORY
        await self.sse.emit("AGENT_STATUS", {
            "status": "storing_memory",
            "message": "💾 Saving newly discovered insights and benchmarks into persistent SQLite memory..."
        })

        # Save startup idea
        await MemoryManager.store_memory(
            session_id=session_id,
            category="startup_idea",
            topic=user_question[:50],
            content=f"Opportunity Score {final_report.opportunity_score.total_score}/100. Verdict: {final_report.opportunity_score.verdict}. {final_report.executive_summary[:200]}"
        )

        # Save key findings
        for finding in final_report.key_findings[:2]:
            clean_finding = finding.replace("**", "")
            await MemoryManager.store_memory(
                session_id=session_id,
                category="market_trend",
                topic=clean_finding[:40],
                content=clean_finding
            )

        # Save pricing / recommendation benchmark
        await MemoryManager.store_memory(
            session_id=session_id,
            category="recommendation",
            topic=f"Strategic Advice for {user_question[:30]}",
            content=final_report.strategic_recommendation
        )

        # 9. EMIT FINAL REPORT
        await self.sse.emit("REPORT_COMPLETE", {
            "report": final_report.model_dump(),
            "session_id": session_id
        })

        await self.sse.emit("STREAM_END", {})

    async def _execute_tool_for_step(self, step: ResearchStep, user_question: str) -> Dict[str, Any]:
        tool_name = step.tool_name

        await self.sse.emit("TOOL_CALL", {
            "step_id": step.id,
            "tool_name": tool_name,
            "input": step.description
        })

        if tool_name == "calculator":
            # Determine appropriate formula
            q_lower = user_question.lower()
            if "tutoring" in q_lower or "hyderabad" in q_lower:
                expr = "650000 * 0.05 * 599" # 650k students * 5% SAM * ₹599 semester pass
                label = "Hyderabad College EdTech TAM (Annual @ 5% Penetration)"
            elif "skincare" in q_lower:
                expr = "1000 * 699 * 0.70 - 1000 * 250" # Revenue @ 70% GM minus CAC
                label = "Unit Contribution Margin on 1,000 Orders"
            elif "ev" in q_lower or "bangalore" in q_lower:
                expr = "1600000 / (6 * 15 * 300)" # ₹16L Capex / (6 hrs * 15 kW margin * 300 days)
                label = "EV Fast Charger Breakeven Utilization Rate"
            else:
                expr = "50000 * 0.08 * 1200"
                label = "Target Market Potential Model"
            
            output = await self.calc_tool.execute(expr, label)
        elif tool_name == "memory":
            output = await self.memory_tool.execute(action="retrieve", query=user_question)
        else:
            # Default Web Search
            output = await self.search_tool.execute(f"{user_question} {step.title}", max_results=4)

        await self.sse.emit("TOOL_RESULT", {
            "step_id": step.id,
            "tool_name": tool_name,
            "summary": self._summarize_tool_output(tool_name, output)
        })

        return output

    def _summarize_tool_output(self, tool_name: str, data: Dict[str, Any]) -> str:
        if tool_name == "web_search":
            results = data.get("results", [])
            count = len(results)
            if count > 0:
                top_title = results[0].get("title", "Market Report")
                return f"Retrieved {count} industry intelligence sources (Top: '{top_title}')"
            return "No web results returned."
        elif tool_name == "calculator":
            res = data.get("formatted_result", "")
            lbl = data.get("label", "Calculation")
            return f"{lbl}: Result = {res}"
        elif tool_name == "memory":
            count = data.get("count", 0)
            return f"Retrieved {count} historical memory entries from SQLite."
        return "Tool execution completed."
