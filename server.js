import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import fetch from 'node-fetch';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;
const groqApiKey = process.env.VITE_GROQ_API_KEY || process.env.GROQ_API_KEY;

app.use(cors());
app.use(express.json());

app.post('/api/analyze', async (req, res) => {
  try {
    if (!groqApiKey) {
      return res.status(500).json({ error: 'Server missing GROQ API key' });
    }

    const { fileInfo } = req.body || {};
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: `You are a medical AI assistant specialized in analyzing health reports. Based on the file names and types provided, generate a comprehensive health analysis in markdown format.`
          },
          {
            role: 'user',
            content: `Files uploaded: ${Array.isArray(fileInfo) ? fileInfo.map(f => `- ${f.name} (${f.size}, ${f.type})`).join('\n') : ''}\n\nProvide a patient-friendly analysis.`
          }
        ],
        temperature: 0.3,
        max_tokens: 2000
      })
    });

    const text = await response.text();
    if (!response.ok) {
      return res.status(response.status).send(text);
    }
    res.type('application/json').send(text);
  } catch (err) {
    res.status(500).json({ error: 'Upstream call failed', details: String(err) });
  }
});

app.listen(port, () => {
  console.log(`[server] listening on http://localhost:${port}`);
});


