import type { VercelRequest, VercelResponse } from '@vercel/node'

// Health check (mirrors GET /api/health in the Cloudflare worker).
export default function handler(_req: VercelRequest, res: VercelResponse) {
  return res.status(200).json({ ok: true })
}
