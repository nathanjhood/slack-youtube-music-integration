import type { Express } from 'express';

import { default as express } from 'express';
import { loadEnvFile } from './loadEnvFile';

loadEnvFile('.env');

const port = 3939;
const domain = '127.0.0.1';
const protocol: 'http' | 'https' = 'http';

const app: Express = express();

app.use(express.json());

const SLACK_TOKEN = process.env.SLACK_USER_TOKEN;
if (typeof SLACK_TOKEN === 'undefined') {
  throw new Error('Missing SLACK_USER_TOKEN');
}

type UpdatePayload = {
  title?: string;
  artist?: string;
  playing?: boolean;
  source?: string;
};

let lastStatusText = '';
let lastUpdatedAt = 0;

const REFRESH_INTERVAL_MS = 60_000; // refresh every 60s

function ellipsize(input: string, max: number): string {
  if (input.length <= max) return input;
  return input.slice(0, Math.max(0, max - 1)).trimEnd() + '…';
}

function buildStatusText(payload: UpdatePayload): string {
  const title = (payload.title || '').trim();
  const artist = (payload.artist || '').trim();

  if (!title) return '';

  const status = artist
    ? `Listening: ${title} — ${artist}`
    : `Listening: ${title}`;

  return ellipsize(status, 100);
}

async function slackProfileSet(profile: {
  status_text: string;
  status_emoji: string;
  status_expiration: number;
}) {
  const res = await fetch('https://slack.com/api/users.profile.set', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${SLACK_TOKEN}`,
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify({ profile }),
  });

  const json = await res.json();

  if (!json.ok) {
    throw new Error(`Slack API error: ${json.error || 'unknown_error'}`);
  }

  return json;
}

async function clearStatus() {
  await slackProfileSet({
    status_text: '',
    status_emoji: '',
    status_expiration: 0,
  });
}

/// Logger
app.use((req, _res, next) => {
  console.log('[server]', req.method, req.url);
  next();
});

app.post('/update', async (req, res) => {
  console.log('[server] body', req.body);
  const now = Date.now();
  try {
    const payload = req.body as UpdatePayload;

    if (!payload.playing) {
      if (lastStatusText !== '') {
        await clearStatus();
        lastStatusText = '';
      }
      res.json({ ok: true, cleared: true });
      return;
    }

    const nextStatus = buildStatusText(payload);

    if (!nextStatus) {
      res.json({ ok: true, skipped: 'empty_status' });
      return;
    }

    if (
      nextStatus === lastStatusText &&
      now - lastUpdatedAt < REFRESH_INTERVAL_MS
    ) {
      res.json({ ok: true, skipped: 'unchanged_recently' });
      return;
    }

    await slackProfileSet({
      status_text: nextStatus,
      status_emoji: ':youtube-music:',
      status_expiration: Math.floor(Date.now() / 1000) + 180,
    });

    lastStatusText = nextStatus;
    lastUpdatedAt = now;
    res.json({ ok: true, status: nextStatus });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

app.listen(port, domain, () => {
  console.log(`Slack bridge listening on ${protocol}://${domain}:${port}`);
});

export { app };
