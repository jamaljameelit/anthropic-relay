// جسر Anthropic — Vercel Serverless: يمرر POST إلى api.anthropic.com/v1/messages
// متغير بيئة مطلوب: RELAY_SECRET (سر مشترك يطابق ANTHROPIC_RELAY_SECRET في خادم EDW)
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const secret = (process.env.RELAY_SECRET || '').trim();
  if (!secret || req.headers['x-relay-secret'] !== secret) {
    return res.status(403).json({ error: 'forbidden' });
  }
  try {
    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': req.headers['x-api-key'] || '',
        'anthropic-version': req.headers['anthropic-version'] || '2023-06-01',
      },
      body: typeof req.body === 'string' ? req.body : JSON.stringify(req.body),
    });
    const text = await upstream.text();
    res
      .status(upstream.status)
      .setHeader('content-type', upstream.headers.get('content-type') || 'application/json')
      .send(text);
  } catch (e) {
    res.status(502).json({ error: String(e && e.message || e) });
  }
}
