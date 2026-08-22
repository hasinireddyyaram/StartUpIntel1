import math
import re
from typing import Dict, Any
from .base import BaseTool

class CalculatorTool(BaseTool):
    name: str = "calculator"
    description: str = "Performs market sizing (TAM/SAM/SOM), unit economics, margins, and financial viability calculations."

    async def execute(self, expression: str, context_label: str = "Financial Projection") -> Dict[str, Any]:
        """
        Safely evaluates mathematical and startup financial metrics.
        """
        # Clean sanitized expression
        clean_expr = re.sub(r'[^0-9\+\-\*\/\(\)\.\,\s\%]', '', expression)
        clean_expr = clean_expr.replace('%', '/100').replace(',', '')
        
        try:
            # Safe evaluation in isolated scope
            allowed_names = {
                "math": math,
                "abs": abs,
                "round": round,
                "min": min,
                "max": max
            }
            result_val = eval(clean_expr, {"__builtins__": None}, allowed_names)
            
            # Format nicely
            if isinstance(result_val, float):
                formatted_val = f"{result_val:,.2f}"
            else:
                formatted_val = f"{result_val:,}"

            return {
                "tool": "calculator",
                "label": context_label,
                "expression": expression,
                "evaluated_formula": clean_expr,
                "result": result_val,
                "formatted_result": formatted_val,
                "status": "success"
            }
        except Exception as e:
            return {
                "tool": "calculator",
                "label": context_label,
                "expression": expression,
                "error": str(e),
                "status": "error"
            }
