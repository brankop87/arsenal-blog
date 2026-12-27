import PostCard from '@/components/PostCard'
import { getUi, type Locale } from '@/lib/i18n'
import type { PostMeta } from '@/lib/posts'

type Props = { posts: PostMeta[]; locale: Locale; accent: string }

// Na racunaru prati citaoca dok skroluje, na telefonu stoji ispod teksta.
export default function LatestStories({ posts, locale, accent }: Props) {
  if (posts.length === 0) return null

  return (
    <nav className="latest-stories" aria-label={getUi(locale).home.latest} style={{ position: 'sticky', top: '8rem' }}>
      <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: accent, margin: '0.75rem 0 0.85rem' }}>
        {getUi(locale).home.latest}
      </div>
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        {posts.map((post) => <PostCard key={post.slug} post={post} size="small" locale={locale} />)}
      </div>
    </nav>
  )
}
