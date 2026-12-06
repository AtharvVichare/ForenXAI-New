export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const hasApiKey = Boolean(process.env.GEMINI_API_KEY);

  if (!hasApiKey) {
    return res.status(503).json({
      status: 'degraded',
      service: 'ForenXAI Vercel Gemini Engine',
      pythonEngine: 'missing_gemini_api_key',
      error: 'GEMINI_API_KEY is not configured in Vercel Environment Variables.',
    });
  }

  return res.status(200).json({
    status: 'ok',
    service: 'ForenXAI Vercel Gemini Engine',
    pythonEngine: 'gemini-cloud',
  });
}
