import { NextResponse } from 'next/server'

// Brevo gasi API kljuc posle 90 dana bez koriscenja. Ako niko ne popuni
// subscribe formu tri meseca, kljuc tiho umre i forma pocne da vraca gresku
// (tako je stari `vercel-prod` kljuc umro krajem jula 2026). Vercel cron
// zove ovu rutu jednom nedeljno: samo CITA listu, ne upisuje i ne salje nista,
// a to je dovoljno da se kljuc racuna kao koriscen.

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  // Vercel cron salje `Authorization: Bearer <CRON_SECRET>` kad je ta env
  // varijabla postavljena. Bez nje ruta ne radi, da je ne bi zvao bilo ko.
  const secret = process.env.CRON_SECRET
  if (!secret) {
    console.error('[brevo-keepalive] Missing CRON_SECRET — set it in Vercel dashboard')
    return NextResponse.json({ error: 'Server misconfigured' }, { status: 500 })
  }
  if (req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const apiKey = process.env.BREVO_API_KEY
  const listId = process.env.BREVO_LIST_ID
  if (!apiKey || !listId) {
    console.error('[brevo-keepalive] Missing BREVO_API_KEY or BREVO_LIST_ID')
    return NextResponse.json({ error: 'Server misconfigured' }, { status: 500 })
  }

  const res = await fetch(`https://api.brevo.com/v3/contacts/lists/${encodeURIComponent(listId)}`, {
    headers: { 'api-key': apiKey, accept: 'application/json' },
    cache: 'no-store',
  })

  if (!res.ok) {
    // Ovo je signal da subscribe forma trenutno NE radi: kljuc je istekao,
    // deaktiviran ili nema Contacts dozvolu. Vidi se u Vercel → Logs.
    const err = (await res.json().catch(() => null)) as { code?: unknown } | null
    console.error('[brevo-keepalive] BREVO KEY NOT WORKING — subscribe is broken. Status:', res.status, 'code:', String(err?.code ?? 'unknown'))
    return NextResponse.json({ ok: false, status: res.status }, { status: 502 })
  }

  const list = (await res.json().catch(() => null)) as { uniqueSubscribers?: number } | null
  console.log('[brevo-keepalive] ok, subscribers:', list?.uniqueSubscribers ?? 'unknown')
  return NextResponse.json({ ok: true })
}
