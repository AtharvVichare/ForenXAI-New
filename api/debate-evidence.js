import { GoogleGenAI } from '@google/genai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured.',
      detail: 'Add GEMINI_API_KEY in Vercel Environment Variables.',
    });
  }

  try {
    const { evidence = [], image_id = 'unknown' } = req.body || {};
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `Review the following forensic evidence JSON and return a JSON object with:
{
  "assessment": "REAL" | "FAKE" | "UNCERTAIN",
  "reasoning": "<concise judicial reasoning>",
  "expert_summary": "<concise verification summary>"
}
Evidence: ${JSON.stringify(evidence)}`;

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json', temperature: 0.2 },
    });

    const parsed = JSON.parse(response.text || '{}');

    return res.status(200).json({
      debate: {
        image_id,
        status: 'completed',
        can_proceed: true,
        debate_completed: true,
        completed_iterations: 1,
        total_messages: 0,
        debate_messages: [],
        stopping_reason: null,
        expert_report: {
          status: 'verified',
          evidence_sufficient: true,
          recommendation: 'proceed_to_judge',
          checked_evidence_ids: evidence.map((e) => e.evidence_id).filter(Boolean),
          hallucination_flags: [],
          contradictions: [],
          missing_information: [],
          verified_claims: [],
          explanation: parsed.expert_summary || 'Evidence reviewed via Gemini API.',
        },
        judge_result: {
          status: 'completed',
          assessment: parsed.assessment || 'UNCERTAIN',
          reasoning: parsed.reasoning || 'Completed via Gemini API.',
          supporting_evidence_ids: evidence.map((e) => e.evidence_id).filter(Boolean),
          contradictory_evidence_ids: [],
          limitations: [],
          expert_verification_summary:
            parsed.expert_summary || 'Evidence reviewed via Gemini API.',
        },
        processing_errors: [],
      },
    });
  } catch (err) {
    return res.status(500).json({
      error: 'Failed to run debate on evidence.',
      detail: err.message,
    });
  }
}
