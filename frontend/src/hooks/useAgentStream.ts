import { useState, useCallback } from 'react';
import { ResearchStep, TraceEvent, OpportunityScore, FinalReport, MemoryItem } from '../types/agent';

export function useAgentStream() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [understanding, setUnderstanding] = useState<string>('');
  const [plan, setPlan] = useState<ResearchStep[]>([]);
  const [trace, setTrace] = useState<TraceEvent[]>([]);
  const [opportunityScore, setOpportunityScore] = useState<OpportunityScore | null>(null);
  const [finalReport, setFinalReport] = useState<FinalReport | null>(null);
  const [retrievedMemories, setRetrievedMemories] = useState<MemoryItem[]>([]);
  const [replanCount, setReplanCount] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  const resetState = useCallback(() => {
    setStatusMessage('');
    setUnderstanding('');
    setPlan([]);
    setTrace([]);
    setOpportunityScore(null);
    setFinalReport(null);
    setRetrievedMemories([]);
    setReplanCount(0);
    setError(null);
  }, []);

  const startResearch = useCallback(async (question: string, sessionId?: string) => {
    resetState();
    setIsStreaming(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8000/api/research/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, session_id: sessionId })
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}: ${response.statusText}`);
      }

      if (!response.body) {
        throw new Error('ReadableStream not supported by browser/server.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const block of lines) {
          const trimmed = block.trim();
          if (!trimmed.startsWith('data:')) continue;

          try {
            const rawJson = trimmed.slice(5).trim();
            if (!rawJson) continue;

            const payload = JSON.parse(rawJson);
            const { event_type, data, timestamp } = payload;

            const traceId = Math.random().toString(36).substring(7);

            switch (event_type) {
              case 'AGENT_STATUS':
                setStatusMessage(data.message || '');
                setTrace(prev => [
                  ...prev,
                  {
                    id: traceId,
                    type: 'agent_status',
                    title: data.message,
                    timestamp: timestamp || new Date().toISOString()
                  }
                ]);
                break;

              case 'MEMORY_RETRIEVED':
                setRetrievedMemories(data.memories || []);
                setTrace(prev => [
                  ...prev,
                  {
                    id: traceId,
                    type: 'memory_retrieved',
                    title: `Retrieved ${data.count} memories from SQLite`,
                    details: data.message,
                    timestamp: timestamp || new Date().toISOString()
                  }
                ]);
                break;

              case 'PLAN_CREATED':
                setUnderstanding(data.understanding || '');
                setPlan(data.steps || []);
                setTrace(prev => [
                  ...prev,
                  {
                    id: traceId,
                    type: 'plan_created',
                    title: `Dynamic plan created (${data.steps?.length || 0} steps)`,
                    details: data.understanding,
                    data: data.steps,
                    timestamp: timestamp || new Date().toISOString()
                  }
                ]);
                break;

              case 'STEP_START':
                setPlan(prev =>
                  prev.map(s => (s.id === data.step_id ? { ...s, status: 'running' } : s))
                );
                break;

              case 'TOOL_CALL':
                setTrace(prev => [
                  ...prev,
                  {
                    id: traceId,
                    type: 'tool_call',
                    title: `Invoking Tool: ${data.tool_name}`,
                    details: data.input,
                    tool: data.tool_name,
                    timestamp: timestamp || new Date().toISOString()
                  }
                ]);
                break;

              case 'TOOL_RESULT':
                setTrace(prev => [
                  ...prev,
                  {
                    id: traceId,
                    type: 'tool_result',
                    title: `Tool Result (${data.tool_name})`,
                    details: data.summary,
                    tool: data.tool_name,
                    timestamp: timestamp || new Date().toISOString()
                  }
                ]);
                break;

              case 'CONFIDENCE_CHECK':
                setTrace(prev => [
                  ...prev,
                  {
                    id: traceId,
                    type: 'confidence_check',
                    title: `Confidence Evaluator: ${(data.score * 100).toFixed(0)}% (${data.evidence_quality})`,
                    details: data.needs_replan
                      ? `⚠️ Evidence below threshold. Gap detected: ${data.missing_aspects?.join(', ')}`
                      : `Evidence verified. Ready to proceed.`,
                    confidence: data.score,
                    timestamp: timestamp || new Date().toISOString()
                  }
                ]);
                break;

              case 'RE_PLAN':
                setReplanCount(c => c + 1);
                setPlan(prev =>
                  prev.map(s =>
                    s.id === data.step_id
                      ? { ...s, status: 'replanned', replan_note: data.strategy }
                      : s
                  )
                );
                setTrace(prev => [
                  ...prev,
                  {
                    id: traceId,
                    type: 'replan',
                    title: `🔄 Autonomous Re-Planning Triggered (Attempt ${data.replan_attempt})`,
                    details: `Reason: ${data.reason}\nStrategy: ${data.strategy}`,
                    timestamp: timestamp || new Date().toISOString()
                  }
                ]);
                break;

              case 'STEP_COMPLETE':
                setPlan(prev =>
                  prev.map(s =>
                    s.id === data.step_id
                      ? { ...s, status: 'completed', output_summary: data.summary }
                      : s
                  )
                );
                break;

              case 'SCORE_GENERATED':
                setOpportunityScore(data.opportunity_score);
                setTrace(prev => [
                  ...prev,
                  {
                    id: traceId,
                    type: 'score_generated',
                    title: `Opportunity Score: ${data.opportunity_score?.total_score}/100`,
                    details: data.opportunity_score?.verdict,
                    timestamp: timestamp || new Date().toISOString()
                  }
                ]);
                break;

              case 'REPORT_COMPLETE':
                setFinalReport(data.report);
                setTrace(prev => [
                  ...prev,
                  {
                    id: traceId,
                    type: 'report_complete',
                    title: '✅ Final Business Report & Recommendations Generated',
                    timestamp: timestamp || new Date().toISOString()
                  }
                ]);
                break;

              default:
                break;
            }
          } catch (err) {
            console.error('Failed to parse SSE line:', block, err);
          }
        }
      }
    } catch (err: any) {
      console.error('Research Stream Error:', err);
      setError(err.message || 'Connection to research agent failed.');
      setTrace(prev => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          type: 'error',
          title: 'Agent Error',
          details: err.message || 'Stream disconnected',
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setIsStreaming(false);
    }
  }, [resetState]);

  return {
    isStreaming,
    statusMessage,
    understanding,
    plan,
    trace,
    opportunityScore,
    finalReport,
    retrievedMemories,
    replanCount,
    error,
    startResearch,
    resetState
  };
}
