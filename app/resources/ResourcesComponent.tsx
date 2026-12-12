"use client";

// app/resources/ResourcesComponent.tsx
// Assembled from components/layout primitives. The local GREEN/GREEN_DARK/PURPLE
// theme block is gone — green now means "verified/live" only, and actions use
// the brand primary like the rest of the site.
// Resource routes are grouped here so visitors can choose a hub before opening
// individual checklists and playbooks.

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText, BookOpen, GraduationCap, Newspaper, ListChecks,
  ArrowRight, Clock, ExternalLink, Terminal, ShoppingBag, MapPin, Wrench,
} from "lucide-react";
import {
  CardGrid,
  CtaBand,
  PageHero,
  Section,
  SectionHeading,
  Accent,
} from "@/components/layout";
import { color, heading, radius, text } from "@/lib/design-tokens";

/* ─── RESOURCE CATEGORIES (CHECKLISTS, VAULTS & PLAYBOOKS) ─── */
type ResourceCard = {
  id: string;
  icon: any;
  title: string;
  desc: string;
  status: string;
  href: string | null;
  cta?: string;
};

const hubCards = [
  {
    id: "news",
    icon: Newspaper,
    title: "SEO News & Market Updates",
    desc: "Sourced updates and practical analysis of changes affecting search, ecommerce, local businesses, and law firms.",
    href: "/resources/news",
    linkLabel: "Browse international news",
    usaHref: "/resources/news/usa",
    usaLabel: "US news",
  },
  {
    id: "solutions",
    icon: Wrench,
    title: "Issues, Solutions & Free Tools",
    desc: "Find diagnostic tools and step-by-step fixes for indexing, technical SEO, local search, and ecommerce problems.",
    href: "/resources/solution",
    linkLabel: "Explore solutions",
    usaHref: "/resources/solution/usa",
    usaLabel: "US solutions dashboard",
  },
  {
    id: "forum",
    icon: BookOpen,
    title: "SEO Discussion Forum",
    desc: "Explore practitioner questions and discussions across technical SEO, ecommerce, law firms, and local search.",
    href: "/resources/forum",
    linkLabel: "Browse discussions",
    usaHref: "/resources/forum/usa",
    usaLabel: "US discussion boards",
  },
  {
    id: "learning",
    icon: GraduationCap,
    title: "SEO Learning Hub",
    desc: "Follow structured learning tracks and practical playbooks for technical, ecommerce, local, and law firm SEO.",
    href: "/resources/learning-hub",
    linkLabel: "Explore the learning hub",
    usaHref: "/resources/learning-hub/usa",
    usaLabel: "US playbooks",
  },
];

const hardcodedCategories: ResourceCard[] = [
  {
    id: "hc-regex",
    icon: Terminal,
    title: "GSC Regex Library & Filter Builder",
    desc: "25+ copy-paste RE2 regex filters for Google Search Console — isolate AI Overview conversational queries, non-branded traffic, law firm case intent, ecommerce SKUs, and indexing bloat.",
    status: "live",
    href: "/resources/gsc-regex-library",
    cta: "Open regex library",
  },
  {
    id: "hc-0",
    icon: ListChecks,
    title: "Law Firm SEO Audit Checklist",
    desc: "The 40 checks run on a law firm's site across Map Pack, organic, AI visibility, legal E-E-A-T and practice-area content. Ungated — no email, no download wall.",
    status: "live",
    href: "/resources/law-firm-seo-audit-checklist",
    cta: "Open the checklist",
  },
  {
    id: "hc-tech",
    icon: Wrench,
    title: "Technical SEO Audit Checklist",
    desc: "Interactive technical SEO workbook covering crawling, indexing recovery, redirects, rendering, Core Web Vitals (LCP/INP/CLS) and AI crawlers. Runs on free Google tools.",
    status: "live",
    href: "/resources/technical-seo-checklist",
    cta: "Open technical checklist",
  },
  {
    id: "hc-woo",
    icon: ShoppingBag,
    title: "WooCommerce & Ecommerce SEO Checklist",
    desc: "Built from our 35,000-product SMK Store and Michigan Outdoor Sports campaigns: stop parameter crawl waste, fix product non-indexing, and structure categories that rank.",
    status: "live",
    href: "/resources/woocommerce-seo-checklist",
    cta: "Open ecommerce checklist",
  },
  {
    id: "hc-gbp",
    icon: MapPin,
    title: "Google Business Profile Checklist",
    desc: "The local Map Pack optimization checklist for HVAC, roofing, legal and home service businesses: primary categories, policy-aligned profile setup, review velocity and local pages.",
    status: "live",
    href: "/resources/google-business-profile-checklist",
    cta: "Open GBP checklist",
  },
  {
    id: "hc-playbook",
    icon: FileText,
    title: "The 35,000-Product Indexing Playbook",
    desc: "The 8-step Search Console indexing recovery playbook behind SMK Store ($5,832 to $19,100/mo) and Michigan Sports & Outdoor (~3,000 to 11,549 indexed pages). Instant PDF.",
    status: "live",
    href: "/resources/ecommerce-indexing-playbook",
    cta: "Read the eight-step guide",
  },
];

/* 🔮 FEATURED (real, published) 🔮 */
const featured = {
  title: "Best Time to Install a New AC Near Me — California 2026",
  type: "Published Article",
  desc: "A full, first-hand SEO content piece written and published for a real client — ranking for high-intent local search.",
  href: "https://www.hvacservicesteam.com/blog/best-time-to-install-a-new-ac-near-me-california-2026",
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const iconMap: Record<string, any> = {
  FileText: FileText,
  BookOpen: BookOpen,
  GraduationCap: GraduationCap,
  Newspaper: Newspaper,
};

export default function ResourcesPageComponent({ initialResources = [] }: { initialResources?: any[] }) {
  const dbResourcesFormatted = initialResources.map((r: any) => ({
    id: r.id,
    icon: iconMap[r.icon] || FileText,
    title: r.title,
    desc: r.description,
    status: r.status,
    href: r.fileUrl || (r.slug ? `/resources/${r.slug}` : null),
    cta: "Open resource",
  }));

  const categories = [...dbResourcesFormatted, ...hardcodedCategories];

  const renderCard = (cat: ResourceCard) => {
    const Icon = cat.icon;
    const isLive = cat.status === "live";

    const inner = (
      <>
        <div className="mb-4 flex items-center justify-between">
          <span
            className={`flex h-11 w-11 items-center justify-center ${radius.chip}`}
            style={{ background: color.primarySoft }}
          >
            <Icon className="h-5 w-5" style={{ color: color.primary }} aria-hidden />
          </span>
          {isLive ? (
            <span
              className={`${heading.eyebrow} inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-neutral-900`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-neutral-900"
                aria-hidden
              />
              Live
            </span>
          ) : (
            <span
              className={`${heading.eyebrow} inline-flex items-center gap-1 rounded-full px-2.5 py-1`}
              style={{ background: color.surface, color: color.subtle }}
            >
              <Clock className="h-3 w-3" aria-hidden /> Coming Soon
            </span>
          )}
        </div>
        <h3 className={`${heading.h4} mb-2`} style={{ color: color.ink }}>
          {cat.title}
        </h3>
        <p className={text.small} style={{ color: color.muted }}>
          {cat.desc}
        </p>
        {isLive ? (
          <span
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-2.5"
            style={{ color: color.primary }}
          >
            {cat.cta || "Open"} <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        ) : null}
      </>
    );

    return cat.href ? (
      <motion.div key={cat.id || cat.title} variants={fadeUp}>
        <Link
          href={cat.href}
          className={`group block h-full ${radius.card} border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-xl`}
          style={{ borderColor: color.border }}
        >
          {inner}
        </Link>
      </motion.div>
    ) : (
      <motion.div
        key={cat.id || cat.title}
        variants={fadeUp}
        className={`h-full ${radius.card} border bg-white p-6 opacity-90`}
        style={{ borderColor: color.border }}
      >
        {inner}
      </motion.div>
    );
  };

  return (
    <main>
      <PageHero
        centered
        eyebrow="Free Resources · No Signup"
        title={<>SEO Resources, Checklists &amp; <Accent>Playbooks</Accent></>}
        subtitle="Find practical SEO news, diagnostic tools, learning tracks, discussion boards, and ungated checklists built around real search problems."
      />

      {/* ── RESOURCE HUBS ── */}
      <Section width="narrow">
        <SectionHeading
          eyebrow="Explore by need"
          title="Browse the resource hubs"
          subtitle="Start with the kind of help you need, then choose the international or US-focused section."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {hubCards.map((hub) => {
            const Icon = hub.icon;
            return (
              <motion.div key={hub.id} variants={fadeUp}>
                <div className={`h-full ${radius.card} border bg-white p-6`} style={{ borderColor: color.border }}>
                  <span className={`mb-4 flex h-11 w-11 items-center justify-center ${radius.chip}`} style={{ background: color.primarySoft }}>
                    <Icon className="h-5 w-5" style={{ color: color.primary }} aria-hidden />
                  </span>
                  <h2 className={`${heading.h4} mb-2`} style={{ color: color.ink }}>{hub.title}</h2>
                  <p className={text.small} style={{ color: color.muted }}>{hub.desc}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
                    <Link href={hub.href} className="inline-flex items-center gap-1.5 hover:underline" style={{ color: color.primary }}>
                      {hub.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link href={hub.usaHref} className="text-slate-600 hover:text-neutral-950 hover:underline">
                      {hub.usaLabel} →
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* ── PRACTITIONER CHECKLISTS, VAULTS & PLAYBOOKS ── */}
      <Section width="narrow">
        <SectionHeading
          eyebrow="Practitioner resources"
          title="Checklists, code libraries & playbooks"
          subtitle="Use these ungated resources to work through technical, ecommerce, local, and law firm SEO issues step by step."
        />
        <motion.div className="mt-8" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <CardGrid variant="cards" columns={2}>
            {categories.map(renderCard)}
          </CardGrid>
        </motion.div>
      </Section>

      {/* ── 2. FEATURED PUBLISHED CLIENT PIECE ── */}
      <Section tone="surface" width="narrow" tight>
        <motion.a
          href={featured.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`group block overflow-hidden ${radius.card} bg-neutral-900 p-8 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl`}
        >
          <span
            className={`${heading.eyebrow} mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-white/80`}
          >
            <FileText className="h-3 w-3" aria-hidden /> {featured.type}
          </span>
          <h2 className={`${heading.h3} mb-2 text-white`}>{featured.title}</h2>
          <p className={`${text.small} mb-4 max-w-2xl text-slate-300`}>{featured.desc}</p>
          <span
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-all group-hover:gap-2.5"
          >
            Read the published article <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </span>
        </motion.a>
      </Section>

      <CtaBand
        eyebrow="Skip the generic guides"
        title="Want SEO advice tailored to your site?"
        body="Skip the generic guides — get a free, founder-led audit of your exact situation."
        actions={[
          {
            href: "/free-audit",
            label: "Get Free SEO Audit",
            icon: <ArrowRight className="h-4 w-4" aria-hidden />,
          },
        ]}
      />
    </main>
  );
}
