import type { Locale } from './i18n'
import type { PostMeta } from './posts'

// Nasa naslovna za postove bez fotografije. Podaci stoje u frontmatteru posta
// (`match` ili `coverText`), a crtaju je DesignedCover (sajt) i share ruta (deljenje).

type Localized = { sr: string; en: string; de: string }

const same = (name: string): Localized => ({ sr: name, en: name, de: name })

// bg: boja protivnicke polovine, ink: boja slova na njoj.
const teams = {
  bournemouth: { name: same('Bournemouth'), bg: '#141212', ink: '#FFFFFF' },
  hal: { name: { sr: 'Hal', en: 'Hull City', de: 'Hull City' }, bg: '#F5A12D', ink: '#17110A' },
  junajted: { name: { sr: 'Junajted', en: 'Man United', de: 'Man United' }, bg: '#3A0608', ink: '#FFFFFF' },
  palas: { name: { sr: 'Kristal Palas', en: 'Crystal Palace', de: 'Crystal Palace' }, bg: '#1B458F', ink: '#FFFFFF' },
  psg: { name: same('PSG'), bg: '#0A2A55', ink: '#FFFFFF' },
  real: { name: same('Real Madrid'), bg: '#E9E6DE', ink: '#15151A' },
  southampton: { name: same('Southampton'), bg: '#F4F1EC', ink: '#1B1416' },
  totenhem: { name: { sr: 'Totenhem', en: 'Tottenham', de: 'Tottenham' }, bg: '#132257', ink: '#FFFFFF' },
}

const competitions = {
  'premijer-liga': { sr: 'Premijer liga', en: 'Premier League', de: 'Premier League' },
  'liga-sampiona': { sr: 'Liga šampiona', en: 'Champions League', de: 'Champions League' },
  'finale-lige-sampiona': { sr: 'Finale Lige šampiona', en: 'Champions League final', de: 'Champions-League-Finale' },
  'fa-kup': { sr: 'FA kup', en: 'FA Cup', de: 'FA Cup' },
}

export type MatchData = {
  opponent: keyof typeof teams
  competition: keyof typeof competitions
  date: string
  goals?: string
  goalsIntl?: string
  against?: string
  againstIntl?: string
  note?: Localized
}

export type CoverTextData = { big: Localized; small: Localized }

type Side = { name: string; score: string; goals: string }

export type Cover =
  | { kind: 'match'; arsenal: Side; opponent: Side; bg: string; ink: string; competition: string; date: string; note: string; label: string }
  | { kind: 'text'; big: string; small: string; label: string }

const RED = '#C8000A 0%, #EF0107'

export function coverBackground(cover: Cover) {
  const [stop, color] = cover.kind === 'match' ? ['50%', cover.bg] : ['68%', '#7E0006']
  return `linear-gradient(102deg, ${RED} ${stop}, ${color} ${stop}, ${color} 100%)`
}

function formatDate(date: string, locale: Locale) {
  const tag = { sr: 'sr-Latn-RS', en: 'en-GB', de: 'de-DE' }[locale]
  return new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date))
}

export function getCover(post: PostMeta, locale: Locale): Cover | null {
  if (post.coverImage) return null

  if (post.match) {
    const { match } = post
    const team = teams[match.opponent]
    const competition = competitions[match.competition]
    if (!team || !competition) throw new Error(`Nepoznat klub ili takmicenje u postu ${post.slug} (src/lib/cover.ts)`)

    const [own = '', other = ''] = (post.score ?? '').split(':')
    const name = team.name[locale]
    const result = own ? ` ${own}${locale === 'en' ? '-' : ':'}${other} ` : ' - '
    return {
      kind: 'match',
      arsenal: { name: 'Arsenal', score: own, goals: (locale === 'sr' ? match.goals : match.goalsIntl ?? match.goals) ?? '' },
      opponent: { name, score: other, goals: (locale === 'sr' ? match.against : match.againstIntl ?? match.against) ?? '' },
      bg: team.bg,
      ink: team.ink,
      competition: competition[locale],
      date: formatDate(match.date, locale),
      note: match.note?.[locale] ?? '',
      label: `Arsenal${result}${name}`,
    }
  }

  if (post.coverText) {
    const big = post.coverText.big[locale]
    const small = post.coverText.small[locale]
    return { kind: 'text', big, small, label: `${big} ${small}` }
  }

  return null
}
