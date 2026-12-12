import type { Metadata } from 'next'
import Nav from '../../../components/Nav'
import Footer from '../../../components/Footer'
import LearningHubClient from './LearningHubClient'

const SITE = 'https://www.searchprex.com'
const PAGE_URL = `${SITE}/resources/learning-hub`

export const metadata: Metadata = {
  title: 'SEO Learning Hub: Free Playbooks & Checklists',
  description:
    'Free SEO playbooks, checklists and technical guides for core SEO, law firms, ecommerce, Shopify and WordPress, written from real client work.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'SearchPrex SEO Learning Hub: Industry Playbooks & Checklists',
    description:
      'Step-by-step SEO curricula and interactive execution checklists for Core SEO, Law Firm Local Pack domination, Ecommerce, Shopify Liquid, and WordPress.',
    url: PAGE_URL,
    siteName: 'SearchPrex',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SearchPrex SEO Learning Hub: Industry Playbooks & Checklists',
    description:
      'Step-by-step SEO curricula and interactive execution checklists for Core SEO, Law Firms, Ecommerce, Shopify, and WordPress.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const LEARNING_HUB_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Resources', item: `${SITE}/resources` },
      { '@type': 'ListItem', position: 3, name: 'Learning Hub', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'SearchPrex SEO Learning Hub & Industry Playbooks',
    description:
      'Structured SEO training tracks and engineering checklists covering Core SEO, Law Firm SEO, Ecommerce Store SEO, Shopify Store SEO, and WordPress SEO.',
    url: PAGE_URL,
    publisher: {
      '@type': 'Organization',
      name: 'SearchPrex',
      url: SITE,
    },
  },
]

export default function LearningHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LEARNING_HUB_JSON_LD) }}
      />
      <Nav />
      <LearningHubClient />
      <Footer />
    </>
  )
}
