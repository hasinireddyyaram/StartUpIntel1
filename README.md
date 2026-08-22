# StartupIntel — Autonomous Startup Intelligence Agent

> Built for Hackathon **Track 1: Agent Hub**  
> Demonstrating the 4 core Agent Hub pillars: **PLAN → USE TOOLS → REMEMBER → EXECUTE** (+ **AUTONOMOUS RE-PLANNING**).

---

## 🌟 Overview

**StartupIntel** is an autonomous AI agent that evaluates business ideas, conducts multi-source market intelligence, extracts competitor pricing models, calculates unit economics, and provides evidence-backed opportunity assessments.

Unlike simple chatbots or fixed rigid sequential scripts, StartupIntel features an **autonomous agent state machine** that:
1. **Plans Dynamically**: Formulates a custom 3–6 step research strategy based on user inquiry.
2. **Selects Tools Autonomously**: Invokes live Web Search (Tavily), a Financial/Unit Economics Calculator, or Persistent Memory as needed.
3. **Persists Memory Across Sessions**: Uses SQLite with FTS5 indexing to recall and connect prior research.
4. **Re-Plans on Low Evidence**: Continuously evaluates confidence and triggers adaptive query re-planning if evidence is incomplete.
5. **Generates Analytical Opportunity Scores (0–100)**: Formats a professional executive report with verified citations vs. agent inferences.

---

## 🚀 Quickstart Guide

### Prerequisites
- Python 3.11+
- Node.js 18+ and npm

---

### 1. Backend Setup

```bash
cd backend

# (Optional) Create virtual environment
python -m venv venv
# On Windows PowerShell:
.\venv\Scripts\Activate.ps1

# Install backend dependencies
pip install -r requirements.txt

# Copy .env configuration
cp .env.example .env
# Edit .env to add your TAVILY_API_KEY / OPENAI_API_KEY (optional: resilient fallback works out-of-the-box)

# Run backend server
python run.py
```
Backend runs at: `http://localhost:8000` (Docs at `http://localhost:8000/docs`)

---

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
```
Frontend runs at: `http://localhost:5173`

---

## 🏗️ Architecture & Core Agent Hub Pillars

```
USER QUESTION
    ↓
🧠 1. UNDERSTAND: Extract core business goal & geography
    ↓
💾 2. RETRIEVE MEMORY: Query SQLite FTS5 for relevant past research
    ↓
📋 3. DYNAMIC PLAN: Generate tailored 3-6 research steps
    ↓
🔧 4. AUTONOMOUS TOOL EXECUTION LOOP
       ├── Web Search Tool (Tavily API)
       ├── Financial TAM / Unit Economics Calculator
       └── Memory Query / Store Tool
    ↓
📊 5. CONFIDENCE EVALUATION: Assess evidence quality & data gaps
    ↓
⚠️ 6. RE-PLANNING (if confidence < 60%): Reformulate strategy & re-search
    ↓
⭐ 7. OPPORTUNITY SCORE: Compute multi-factor 0–100 analytical rating
    ↓
📝 8. REPORT SYNTHESIS: Distinguish verified facts from agent inferences
    ↓
💾 9. PERSIST TO MEMORY: Save findings into SQLite for future sessions
```

---

## 📂 Project Structure

```
StartupIntel/
├── backend/
│   ├── app/
│   │   ├── agent/
│   │   │   ├── engine.py          # Master agent orchestration loop
│   │   │   ├── planner.py         # Dynamic 3-6 step planner
│   │   │   ├── evaluator.py       # Confidence check & re-planning engine
│   │   │   ├── synthesizer.py     # Opportunity score & report generator
│   │   │   └── state.py           # Agent typed state schemas
│   │   ├── tools/
│   │   │   ├── base.py            # Base tool interface
│   │   │   ├── search.py          # Tavily search provider + fallback
│   │   │   ├── calculator.py      # TAM, margins, CAC/LTV calculator
│   │   │   └── memory_tool.py     # Memory retrieval/storage tool
│   │   ├── memory/
│   │   │   ├── database.py        # SQLite schema & FTS5 virtual tables
│   │   │   └── memory_manager.py  # Persistent memory retrieval & ranking
│   │   ├── models/
│   │   │   ├── api.py             # FastAPI request/response models
│   │   │   └── report.py          # Structured report & score models
│   │   ├── services/
│   │   │   ├── llm_provider.py    # Multi-provider LLM interface
│   │   │   └── event_stream.py    # SSE stream dispatcher
│   │   ├── config.py              # Application settings
│   │   └── main.py                # FastAPI endpoints & CORS
│   ├── requirements.txt
│   ├── .env.example
│   └── run.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx         # Brand & live status pill
│   │   │   ├── QuestionInput.tsx  # Natural language input + demo presets
│   │   │   ├── PlanView.tsx       # Dynamic 3-6 step progress visualizer
│   │   │   ├── LiveTrace.tsx      # Real-time agent execution stream
│   │   │   ├── OpportunityScoreCard.tsx # Score / 100 + factor breakdown
│   │   │   ├── ReportView.tsx     # Structured executive report
│   │   │   ├── MemorySidebar.tsx  # SQLite cross-session memory viewer
│   │   │   └── SourcesList.tsx    # Traceable verified citations
│   │   ├── hooks/
│   │   │   └── useAgentStream.ts  # SSE streaming hook
│   │   ├── types/
│   │   │   └── agent.ts           # TypeScript interfaces
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.ts
│
├── README.md
└── .gitignore
```

---

## 🎯 Demo Scenarios for Judges

1. **Scenario 1 (Main Demo)**:
   - Input: *"I want to start an AI tutoring business for college students in Hyderabad. Is this a good opportunity?"*
   - Observe: Dynamic 5-step plan, Tavily search, Financial TAM calculator, Opportunity Score (~82/100), and SQLite memory storage.

2. **Scenario 2 (Cross-Session Memory Test)**:
   - Input: *"Now compare my Hyderabad idea with the companies and benchmarks we researched earlier."*
   - Observe: Agent queries SQLite memory, retrieves prior findings from Session 1, and incorporates them into the new comparative report.

3. **Scenario 3 (Autonomous Re-Planning Demo)**:
   - Input: *"What are the biggest risks and unit economics of launching a D2C skincare brand in India?"*
   - Observe: Agent performs confidence check, detects pricing/CAC gap, visibly triggers **Re-Planning (Attempt 1)**, reformulates query, and produces report with COD/RTO risk breakdown.
