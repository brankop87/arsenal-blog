import type { Metadata } from 'next'
import LocalizedBlogPostPage from '@/components/LocalizedBlogPostPage'
import { getAllPosts, getPostBySlug, localizePost } from '@/lib/posts'
import { getShareMetadata } from '@/lib/shareImage'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  const localized = localizePost(post, 'de')

  return {
    title: localized.title,
    description: localized.excerpt,
    alternates: {
      canonical: `/de/blog/${post.slug}`,
    },
    ...getShareMetadata(localized, 'de'),
  }
}

export default async function GermanBlogPostPage({ params }: Props) {
  const { slug } = await params
  return <LocalizedBlogPostPage slug={slug} locale="de" />
}
