const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' }));

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'text-bison-001';

app.post('/api/gemini', async (req, res) => {
  if (!API_KEY) return res.status(500).json({ error: 'Server missing GEMINI_API_KEY in environment' });

  const { analysis, imageBase64 } = req.body || {};

  // Compose a clear, safety-conscious prompt for the model
  const prompt = `You are a helpful, cautious medical first-aid assistant. Based on the following image analysis information, provide the most likely diagnosis or condition(s), a confidence estimate, clear first-aid steps a layperson can follow (ordered, concise), and explicit guidance on when to call emergency services. Do NOT provide definitive medical diagnoses; emphasize when professional care is needed.\n\nImage analysis:\n${JSON.stringify(analysis)}`;

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta2/models/${MODEL}:generateMessage?key=${API_KEY}`;
    const body = {
      messages: [
        { role: 'user', content: { text: prompt } }
      ],
      temperature: 0.2,
      maxOutputTokens: 800
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    // Attempt to extract the reply text from common Gemini response shapes
    let reply = null;
    if (data?.candidates && data.candidates.length) {
      reply = data.candidates[0].content?.text || JSON.stringify(data.candidates[0]);
    } else if (data?.output && Array.isArray(data.output) && data.output.length) {
      // older/newer variants
      reply = data.output.map(o => o.content?.text || JSON.stringify(o)).join('\n');
    } else {
      reply = JSON.stringify(data);
    }

    res.json({ reply });
  } catch (err) {
    console.error('Gemini proxy error:', err);
    res.status(500).json({ error: err.message || 'Unknown error contacting Gemini API' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Gemini proxy listening on http://localhost:${port}`));
