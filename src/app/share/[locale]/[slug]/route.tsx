import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { categoryLabels } from '@/lib/categories'
import { supportedLocales, type Locale } from '@/lib/i18n'
import { getAllPosts, localizePostMeta } from '@/lib/posts'
import { getCategoryTheme } from '@/lib/postTheme'
import { SHARE_IMAGE_SIZE } from '@/lib/shareImage'
import { coverBackground, getCover, type Cover } from '@/lib/cover'

// Sve kartice se prave jednom, tokom build-a. Nista se ne crta na zahtev.
export const dynamic = 'force-static'
export const dynamicParams = false

type Params = { locale: string; slug: string }

export function generateStaticParams(): Params[] {
  return getAllPosts()
    .filter((post) => !post.coverImage)
    .flatMap((post) => supportedLocales.map((locale) => ({ locale, slug: post.slug })))
}

function fontFile(family: string, file: string) {
  return readFile(path.join(process.cwd(), 'node_modules/@fontsource', family, 'files', file))
}

// latin-ext je obavezan: bez njega nema nasih slova sa kvacicama.
// @fontsource mora da ostane na v5: v6 nema .woff, a next/og ne cita .woff2.
async function loadFonts() {
  const [playfair, playfairExt, barlow, barlowExt] = await Promise.all([
    fontFile('playfair-display', 'playfair-display-latin-900-normal.woff'),
    fontFile('playfair-display', 'playfair-display-latin-ext-900-normal.woff'),
    fontFile('barlow-condensed', 'barlow-condensed-latin-700-normal.woff'),
    fontFile('barlow-condensed', 'barlow-condensed-latin-ext-700-normal.woff'),
  ])

  return [
    { name: 'Playfair', data: playfair, weight: 900 as const },
    { name: 'PlayfairExt', data: playfairExt, weight: 900 as const },
    { name: 'Barlow', data: barlow, weight: 700 as const },
    { name: 'BarlowExt', data: barlowExt, weight: 700 as const },
  ]
}

function titleSize(length: number, hasScore: boolean) {
  const size = length > 85 ? 56 : length > 60 ? 64 : 76
  return hasScore ? size - 8 : size
}

const DISPLAY = 'Playfair, PlayfairExt'

function CoverCard({ cover }: { cover: Cover }) {
  const frame = {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'space-between',
    padding: '40px 64px 36px',
    color: '#fff',
    backgroundImage: coverBackground(cover),
    fontFamily: 'Barlow, BarlowExt',
  }

  if (cover.kind === 'text') {
    return (
      <div style={frame}>
        <div style={{ display: 'flex', fontFamily: DISPLAY, fontSize: 38 }}>The Cannon</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 280, lineHeight: 0.95 }}>{cover.big}</div>
          <div style={{ display: 'flex', fontSize: 52, letterSpacing: 2, textTransform: 'uppercase' }}>{cover.small}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 2 }}>cannonculture.com</div>
      </div>
    )
  }

  const sides = [
    { ...cover.arsenal, ink: '#fff', align: 'flex-start' as const, note: '' },
    { ...cover.opponent, ink: cover.ink, align: 'flex-end' as const, note: cover.note },
  ]

  return (
    <div style={frame}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, letterSpacing: 3, textTransform: 'uppercase' }}>
        <div style={{ display: 'flex' }}>{cover.competition}</div>
        <div style={{ display: 'flex', color: cover.ink }}>{cover.date}</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        {sides.map((side) => (
          <div key={side.name} style={{ display: 'flex', flexDirection: 'column', alignItems: side.align, width: '48%', color: side.ink }}>
            <div style={{ display: 'flex', fontSize: side.score ? 46 : 82, letterSpacing: 3, textTransform: 'uppercase' }}>{side.name}</div>
            {side.score ? <div style={{ display: 'flex', fontSize: 290, lineHeight: 0.95 }}>{side.score}</div> : null}
            {side.goals ? <div style={{ display: 'flex', fontSize: 30 }}>{side.goals}</div> : null}
            {side.note ? <div style={{ display: 'flex', fontSize: 30 }}>{side.note}</div> : null}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', fontFamily: DISPLAY, fontSize: 38 }}>The Cannon</div>
    </div>
  )
}

export async function GET(_request: Request, { params }: { params: Promise<Params> }) {
  const { locale: rawLocale, slug } = await params
  const locale = rawLocale as Locale
  const source = getAllPosts().find((post) => post.slug === slug)
  if (!source) return new Response('Not found', { status: 404 })

  const post = localizePostMeta(source, locale)
  const theme = getCategoryTheme(post.category)
  const cover = getCover(post, locale)
  if (cover) {
    return new ImageResponse(<CoverCard cover={cover} />, { ...SHARE_IMAGE_SIZE, fonts: await loadFonts() })
  }

  const score = locale === 'en' ? post.score?.replace(':', '-') : post.score

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px 52px 76px',
          color: '#fff',
          backgroundColor: '#0A0A0A',
          backgroundImage: `radial-gradient(circle at 92% 8%, ${theme.glow} 0%, rgba(10,10,10,0) 55%)`,
          fontFamily: 'Barlow, BarlowExt',
        }}
      >
        <div style={{ position: 'absolute', left: 0, top: 0, width: 14, height: 630, backgroundColor: theme.accent }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 60,
                height: 60,
                marginRight: 20,
                borderRadius: 30,
                backgroundColor: '#EF0107',
                fontSize: 32,
              }}
            >
              A
            </div>
            <div style={{ fontFamily: 'Playfair, PlayfairExt', fontSize: 42 }}>The Cannon</div>
          </div>
          <div style={{ fontSize: 30, letterSpacing: 4, textTransform: 'uppercase', color: 'rgba(255,255,255,0.85)' }}>
            {categoryLabels[post.category][locale]}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              flex: 1,
              fontFamily: 'Playfair, PlayfairExt',
              fontSize: titleSize(post.title.length, Boolean(score)),
              lineHeight: 1.14,
            }}
          >
            {post.title}
          </div>
          {score ? (
            <div style={{ display: 'flex', marginLeft: 48, fontSize: 210, lineHeight: 1 }}>
              {score}
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', fontSize: 30, letterSpacing: 2, color: '#C4A35A' }}>cannonculture.com</div>
      </div>
    ),
    { ...SHARE_IMAGE_SIZE, fonts: await loadFonts() },
  )
}
