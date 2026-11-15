import rateLimit from 'express-rate-limit';

// Generous per-guest limit — enough for a real back-and-forth conversation,
// tight enough to stop a single IP from hammering the (paid) API.
export const perIpChatLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "You've sent a lot of messages — please try again in a little while." },
});

export const MAX_MESSAGE_LENGTH = 1000; // characters, generous for a guest question

// Backstop against the public, no-login chat endpoint being hammered from
// many IPs at once (e.g. a bot/crawler) — per-IP limiting alone wouldn't
// catch that. Resets at UTC midnight. In-memory, so it resets on redeploy —
// acceptable for a soft daily cap rather than a hard billing guarantee.
const DAILY_MESSAGE_CAP = 3000;
let dayKey = null;
let countToday = 0;

function currentDayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function dailyBudgetGuard(req, res, next) {
  const today = currentDayKey();
  if (today !== dayKey) {
    dayKey = today;
    countToday = 0;
  }

  if (countToday >= DAILY_MESSAGE_CAP) {
    return res.status(503).json({
      error: "We've hit today's question limit for the wedding assistant — please try again tomorrow, or reach out to the family directly.",
    });
  }

  countToday += 1;
  next();
}
