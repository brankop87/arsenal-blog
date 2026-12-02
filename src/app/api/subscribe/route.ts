import { NextResponse } from 'next/server'

const MAX_EMAIL = 200

// Rate limit u memoriji instance. Na serverless-u nije globalno stanje, ali
// podize cenu spama sa "besplatno" na "mora da rotira IP i ceka".
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function isRateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent)
    return true
  }

  recent.push(now)
  hits.set(ip, recent)

  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key)
    }
  }

  return false
}

function clientIp(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for')
  return forwarded?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown'
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const { email, company } = body as Record<string, unknown>

  // Honeypot: skriveno polje koje pravi posetilac nikad ne popuni. Ako je
  // popunjeno, tiho vrati uspeh da bot ne zna da je otkriven.
  if (typeof company === 'string' && company.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  if (!email || typeof email !== 'string') {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
  }

  const trimmed = email.trim()

  if (trimmed.length > MAX_EMAIL || !isValidEmail(trimmed)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
  }

  if (isRateLimited(clientIp(req))) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const apiKey = process.env.BREVO_API_KEY
  const listId = process.env.BREVO_LIST_ID

  if (!apiKey || !listId) {
    console.error('[subscribe] Missing env vars — set BREVO_API_KEY and BREVO_LIST_ID in Vercel dashboard')
    return NextResponse.json({ error: 'Server misconfigured' }, { status: 500 })
  }

  const res = await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: trimmed,
      listIds: [parseInt(listId, 10)],
      updateEnabled: true,
    }),
  })

  if (!res.ok) {
    // Samo Brevo `code` (npr. permission_denied, unauthorized), bez punog
    // odgovora, da u logove ne procuri email ili drugi PII.
    const err = (await res.json().catch(() => null)) as { code?: unknown } | null
    console.error('[subscribe] Brevo rejected request — status:', res.status, 'code:', String(err?.code ?? 'unknown'))
    return NextResponse.json({ error: 'Subscription failed' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
