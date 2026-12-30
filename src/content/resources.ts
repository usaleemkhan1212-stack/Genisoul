import type { PhotoKey } from './images'
import { childDevelopmentArticles } from './articles/childDevelopment'
import { parentingArticles } from './articles/parenting'
import { psychologyArticles } from './articles/psychology'
import { emotionalWellbeingArticles } from './articles/emotionalWellbeing'
import { personalGrowthArticles } from './articles/personalGrowth'

/**
 * Resource articles — evergreen, plain-language guides, four per category.
 * Articles live in ./articles/<category>.ts and are aggregated here.
 *
 * Body paragraphs are plain strings; a string beginning with "## " renders as
 * a subheading. Content is general information, written to inform rather than
 * to diagnose or treat, and is not a substitute for professional assessment.
 */
export type ArticleCategory =
  | 'Psychology'
  | 'Parenting'
  | 'Child Development'
  | 'Emotional Wellbeing'
  | 'Personal Growth'

export const articleCategories: ArticleCategory[] = [
  'Psychology',
  'Parenting',
  'Child Development',
  'Emotional Wellbeing',
  'Personal Growth',
]

export interface Article {
  slug: string
  title: string
  category: ArticleCategory
  excerpt: string
  readTime: string
  photo: PhotoKey
  status: 'draft' | 'published'
  /** Planned structure; shown instead of the body while a draft. */
  outline: string[]
  body: string[]
}

export const articles: Article[] = [
  ...childDevelopmentArticles,
  ...parentingArticles,
  ...psychologyArticles,
  ...emotionalWellbeingArticles,
  ...personalGrowthArticles,
]

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug)

export const hasDraftArticles = () => articles.some((a) => a.status === 'draft')

export const articlesByCategory = (category: ArticleCategory) => articles.filter((a) => a.category === category)
