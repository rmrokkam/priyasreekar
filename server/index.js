import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import rateLimit from 'express-rate-limit';
import { askWeddingAssistant } from './anthropicClient.js';
import { perIpChatLimiter, dailyBudgetGuard, MAX_MESSAGE_LENGTH } from './rateLimiter.js';
import { startSheetSync, syncSheetData } from './sheetSync.js';
import { getEventEnrichment } from './sheetEnrichment.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, '..', 'dist');

const app = express();

// Railway sits behind a proxy — without this, req.ip is the proxy's address
// for every request, which would break per-IP rate limiting entirely.
app.set('trust proxy', 1);

app.use(express.json({ limit: '10kb' }));

app.post('/api/wedding/chat', perIpChatLimiter, dailyBudgetGuard, async (req, res) => {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (!message) {
    return res.status(400).json({ error: 'Message is required.' });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({ error: `Message is too long (max ${MAX_MESSAGE_LENGTH} characters).` });
  }

  try {
    const reply = await askWeddingAssistant(message);
    res.json({ reply });
  } catch (error) {
    console.error('Wedding assistant error:', error);
    res.status(502).json({ error: 'The wedding assistant is having trouble right now — please try again in a moment.' });
  }
});

app.get('/api/wedding/data', (req, res) => {
  res.json(getEventEnrichment());
});

const refreshLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false });

app.post('/api/wedding/refresh', refreshLimiter, async (req, res) => {
  try {
    await syncSheetData();
    res.json(getEventEnrichment());
  } catch (error) {
    console.error('Manual sheet refresh failed:', error);
    res.status(502).json({ error: 'Could not refresh from the sheet right now.' });
  }
});

app.use(express.static(distDir));

// SPA fallback for client-side routing — must come after the API routes
// and static assets so it never shadows them. No path pattern (rather than
// '*') because Express 5's stricter path parser rejects a bare wildcard.
app.use((req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  startSheetSync();
});
