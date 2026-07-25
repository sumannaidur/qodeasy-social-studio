import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '25mb' }));

// Helper to get GoogleGenAI client lazily
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  const aiAvailable = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY';
  res.json({
    status: 'ok',
    service: 'Qodeasy Social Studio API',
    aiAvailable,
    timestamp: new Date().toISOString()
  });
});

// API: Process prompt intake and generate up to 3 clarification questions or brief
app.post('/api/campaigns/clarify', async (req, res) => {
  try {
    const { prompt, brandKitName, selectedPlatforms, sources } = req.body;
    const ai = getGenAI();

    if (!ai) {
      // Fallback deterministic smart clarification generator if no API key set
      return res.json({
        needsClarification: true,
        questions: [
          {
            id: 'q1',
            question: 'What is the primary key outcome or conversion goal for this campaign?',
            contextReason: 'Target call-to-action impacts headline framing and platform copy tone.',
            options: ['Whitepaper / Report Download', 'Schedule a Product Demo', 'Brand Awareness & Engagement', 'Event Registration'],
            suggestedAnswer: 'Whitepaper / Report Download'
          },
          {
            id: 'q2',
            question: 'Who is the main target audience for this content?',
            contextReason: 'Determines reading level, terminology density, and visual depth.',
            options: ['Executive Leadership (CTO/CMO)', 'Engineering & IT Practitioners', 'General Business Community', 'Partners & Resellers'],
            suggestedAnswer: 'Executive Leadership (CTO/CMO)'
          },
          {
            id: 'q3',
            question: 'Which research freshness window should be required for claims?',
            contextReason: 'Ensures factual claims remain valid and unexpired.',
            options: ['Strict 30 Days (Internal Documents Only)', '90 Days Window', 'Current Year Benchmark'],
            suggestedAnswer: 'Strict 30 Days (Internal Documents Only)'
          }
        ]
      });
    }

    const aiPrompt = `You are the Planning Agent for Qodeasy Social Studio.
The user wants to create a social media campaign with prompt: "${prompt}".
Brand Kit: ${brandKitName || 'Default'}
Platforms: ${(selectedPlatforms || []).join(', ')}
Sources attached: ${(sources || []).join(', ')}

Analyze if the prompt needs clarification. Return JSON with format:
{
  "needsClarification": true,
  "questions": [
    {
      "id": "q1",
      "question": "Question text",
      "contextReason": "Reason why this matters for campaign quality",
      "options": ["Option 1", "Option 2", "Option 3"],
      "suggestedAnswer": "Option 1"
    }
  ]
}
Ask at most 3 concise questions. Keep response valid raw JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: aiPrompt,
      config: { responseMimeType: 'application/json' }
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/campaigns/clarify:', error);
    res.status(500).json({ error: error.message || 'Clarification failed' });
  }
});

// API: Revise asset using natural language
app.post('/api/campaigns/revise-asset', async (req, res) => {
  try {
    const { instruction, assetType, currentContent, scope } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        revisedContent: currentContent,
        changeSummary: `Applied rule: "${instruction}". Scope: ${scope || 'asset'}.`
      });
    }

    const prompt = `You are the Design & Copywriting Agent for Qodeasy Social Studio.
Instruction: "${instruction}"
Scope: ${scope}
Asset Type: ${assetType}
Current Content: ${JSON.stringify(currentContent)}

Revise the content according to the user instruction while preserving brand guidelines, headline clarity, and visual appeal. Return JSON:
{
  "revisedContent": <updated structure or string>,
  "changeSummary": "Brief description of changes made"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/campaigns/revise-asset:', error);
    res.status(500).json({ error: error.message || 'Revision failed' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Qodeasy Social Studio Server running on http://localhost:${PORT}`);
  });
}

startServer();
