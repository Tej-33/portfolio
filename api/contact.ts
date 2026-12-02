import type { VercelRequest, VercelResponse } from '@vercel/node'

// Contact form endpoint (mirrors the Cloudflare worker in src/worker).
// Validates and acknowledges; it does not persist or send anything.
const MAX_BODY = 16 * 1024

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  // Enforce the same body-size limit as the worker (16 kB).
  const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? '')
  if (raw.length > MAX_BODY) {
    return res.status(413).json({ error: 'Request is too large.' })
  }

  let body: { name?: unknown; email?: unknown; message?: unknown } | null = null
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body as typeof body)
  } catch {
    body = null
  }

  if (typeof body?.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    return res.status(400).json({ error: 'Enter a valid email address.' })
  }
  if (typeof body.message !== 'string' || !body.message.trim() || body.message.length > 2000) {
    return res.status(400).json({ error: 'Write a few words about the project.' })
  }

  return res.status(200).json({ ok: true, demo: true })
}
