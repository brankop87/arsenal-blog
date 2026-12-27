import type { Metadata } from 'next'
import type { Locale } from './i18n'
import type { PostMeta } from './posts'

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 }

// Slika koja se vidi kad se link podeli (Viber, WhatsApp, Facebook, X).
// Post sa fotografijom koristi svoju, a post bez nje dobija karticu sa naslovom
// koju pravi src/app/share/[locale]/[slug]/route.tsx.
export function getShareMetadata(post: PostMeta, locale: Locale): Pick<Metadata, 'openGraph' | 'twitter'> {
  const image = post.coverImage
    ? { url: post.coverImage }
    : { url: `/share/${locale}/${post.slug}`, ...SHARE_IMAGE_SIZE, type: 'image/png', alt: post.title }

  return {
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [image.url],
    },
  }
}
