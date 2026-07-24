let lastSent = '';
let lastSentAt = 0;
const MIN_INTERVAL_MS = 5000;

console.log('[ytm-slack] service worker started');
console.log('[ytm-slack] runtime id', chrome?.runtime?.id);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('[ytm-slack] got message', message, sender);

  void (async () => {
    try {
      await handleUpdate(message.payload);
      sendResponse({ ok: true });
    } catch (err) {
      console.error('[ytm-slack] fetch failed', err);
      sendResponse({ ok: false, error: String(err) });
    }
  })();

  return true;
});

async function handleUpdate(payload) {
  const now = Date.now();
  const serialized = JSON.stringify(payload);

  if (serialized === lastSent && now - lastSentAt < MIN_INTERVAL_MS) {
    return;
  }

  if (now - lastSentAt < MIN_INTERVAL_MS) {
    return;
  }

  lastSent = serialized;
  lastSentAt = now;

  console.log('[ytm-slack] posting to localhost', payload);

  const res = await fetch('http://127.0.0.1:3939/update', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: serialized,
  });

  const text = await res.text();
  console.log('[ytm-slack] localhost response', res.status, text);
}
