import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_VOICES = new Set(['Charon', 'Kore', 'Puck', 'Fenrir', 'Zephyr']);

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/lector', async (req, res) => {
    try {
      const body = req.body as {
        text?: unknown;
        voiceName?: unknown;
        role?: unknown;
      };

      if (typeof body?.text !== 'string' || !body.text.trim()) {
        res.status(400).json({ error: 'Brak tekstu do odczytania.' });
        return;
      }

      const rawText = body.text.trim();
      const text = rawText.length > 4800 ? rawText.slice(0, 4800) : rawText;

      const requestedVoice = typeof body.voiceName === 'string' ? body.voiceName : 'Charon';
      const voiceName = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : 'Charon';

      const role = typeof body.role === 'string' ? body.role : 'lector';
      const stylePrompt =
        role === 'psalm'
          ? 'Reverent, calm, poetic Polish liturgical cantor reciting a Responsorial Psalm clearly with gentle rhythmic pauses.'
          : role === 'prayer'
            ? 'Solemn, reverent, unhurried Polish Roman Catholic priest proclaiming a liturgical prayer clearly and warmly.'
            : 'Reverent, clear, measured Polish liturgical lector proclaiming Sacred Scripture with natural, dignified pauses.';

      const ai = createGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Klucz GEMINI_API_KEY nie jest skonfigurowany w panelu Settings > Secrets.',
        });
        return;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text,
                speechMetadata: {
                  style: stylePrompt,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({
          error: 'Nie udało się wygenerować nagrania głosowego dla tego fragmentu.',
        });
        return;
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Nieoczekiwany błąd lektora AI.';
      const status =
        message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY')
            ? 403
            : 500;
      res.status(status).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Serwer Mszału Rzymskiego działa na porcie ${port}`);
  });
}

startServer();
