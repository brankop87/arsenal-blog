import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import { Category, categoryLabels } from './categories'
import { Locale } from './i18n'
import type { CoverTextData, MatchData } from './cover'

export type { Category }
export { categoryLabels }

const postsDir = path.join(process.cwd(), 'content/posts')

function getLocalizedPostsDir(locale: Exclude<Locale, 'sr'>) {
  return path.join(postsDir, locale)
}

async function markdownToHtml(markdown: string) {
  const processed = await remark()
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeStringify)
    .process(markdown)

  return processed.toString()
}

export type PostMeta = {
  slug: string
  title: string
  excerpt: string
  titleEn?: string
  excerptEn?: string
  titleDe?: string
  excerptDe?: string
  date: string
  publishedAt?: string
  category: Category
  coverImage: string
  score?: string
  match?: MatchData
  coverText?: CoverTextData
  instagramPostId?: string
  instagramAccount?: string
  featured: boolean
}

export type Post = PostMeta & {
  contentHtml: string
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDir)) return []
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith('.md'))
  const posts = files.map((filename) => {
    const slug = filename.replace(/\.md$/, '')
    const filepath = path.join(postsDir, filename)
    const raw = fs.readFileSync(filepath, 'utf-8')
    const { data } = matter(raw)
    return {
      meta: {
        slug,
        title: data.title ?? '',
        excerpt: data.excerpt ?? '',
        titleEn: data.titleEn ?? '',
        excerptEn: data.excerptEn ?? '',
        titleDe: data.titleDe ?? '',
        excerptDe: data.excerptDe ?? '',
        date: data.date ?? '',
        publishedAt: data.publishedAt ?? '',
        category: data.category ?? 'vesti',
        coverImage: data.coverImage ?? '',
        score: data.score ?? '',
        match: data.match,
        coverText: data.coverText,
        instagramPostId: data.instagramPostId ?? '',
        instagramAccount: data.instagramAccount ?? '',
        featured: data.featured ?? false,
      } satisfies PostMeta,
      modifiedAt: fs.statSync(filepath).mtimeMs,
    }
  })

  return posts
    .sort((a, b) => {
      const bPublishedAt = b.meta.publishedAt || b.meta.date
      const aPublishedAt = a.meta.publishedAt || a.meta.date
      const dateDiff = new Date(bPublishedAt).getTime() - new Date(aPublishedAt).getTime()
      if (dateDiff !== 0) return dateDiff

      if (a.meta.featured !== b.meta.featured) {
        return Number(b.meta.featured) - Number(a.meta.featured)
      }

      return b.modifiedAt - a.modifiedAt
    })
    .map(({ meta }) => meta)
}

export function getPostsByCategory(cat: string): PostMeta[] {
  return getAllPosts().filter((p) => p.category === cat)
}

// Sta citalac moze dalje da cita. Racuna se pri svakom build-u, pa i stari tekstovi
// sami dobijaju nove: `latest` su najnoviji, `nearby` tekstovi iz istog perioda.
export function getReadMore(slug: string, count = 3): { latest: PostMeta[]; nearby: PostMeta[] } {
  const all = getAllPosts()
  const time = (p: PostMeta) => new Date(p.publishedAt || p.date).getTime()
  const current = all.find((p) => p.slug === slug)
  const others = all.filter((p) => p.slug !== slug)
  const latest = others.slice(0, count)
  if (!current) return { latest, nearby: [] }

  const nearby = others
    .slice(count)
    .sort((a, b) => Math.abs(time(a) - time(current)) - Math.abs(time(b) - time(current)))
    .slice(0, count)

  return { latest, nearby }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const filepath = path.join(postsDir, `${slug}.md`)
  if (!fs.existsSync(filepath)) return null
  const raw = fs.readFileSync(filepath, 'utf-8')
  const { data, content } = matter(raw)
  const contentHtml = await markdownToHtml(content)
  return {
    slug,
    title: data.title ?? '',
    excerpt: data.excerpt ?? '',
    titleEn: data.titleEn ?? '',
    excerptEn: data.excerptEn ?? '',
    titleDe: data.titleDe ?? '',
    excerptDe: data.excerptDe ?? '',
    date: data.date ?? '',
    publishedAt: data.publishedAt ?? '',
    category: data.category ?? 'vesti',
    coverImage: data.coverImage ?? '',
    score: data.score ?? '',
    match: data.match,
    coverText: data.coverText,
    instagramPostId: data.instagramPostId ?? '',
    instagramAccount: data.instagramAccount ?? '',
    featured: data.featured ?? false,
    contentHtml,
  }
}

export async function getLocalizedPostContent(slug: string, locale: Exclude<Locale, 'sr'>): Promise<string | null> {
  const filepath = path.join(getLocalizedPostsDir(locale), `${slug}.md`)
  if (!fs.existsSync(filepath)) return null

  const raw = fs.readFileSync(filepath, 'utf-8')
  const { content } = matter(raw)
  return markdownToHtml(content)
}

export function localizePostMeta(post: PostMeta, locale: Locale): PostMeta {
  if (locale === 'en') {
    return {
      ...post,
      title: post.titleEn || post.title,
      excerpt: post.excerptEn || post.excerpt,
    }
  }

  if (locale === 'de') {
    return {
      ...post,
      title: post.titleDe || post.titleEn || post.title,
      excerpt: post.excerptDe || post.excerptEn || post.excerpt,
    }
  }

  return post
}

export function localizePost(post: Post, locale: Locale): Post {
  if (locale === 'en') {
    return {
      ...post,
      title: post.titleEn || post.title,
      excerpt: post.excerptEn || post.excerpt,
    }
  }

  if (locale === 'de') {
    return {
      ...post,
      title: post.titleDe || post.titleEn || post.title,
      excerpt: post.excerptDe || post.excerptEn || post.excerpt,
    }
  }

  return post
}
