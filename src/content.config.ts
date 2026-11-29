import { defineCollection, z } from 'astro:content';
import { seoSchema } from '@jdevalk/astro-seo-graph';
import { REPORT_CATEGORIES, REPORT_FORMATS } from './lib/report-categories';

const reports = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string().min(5).max(120),
    /** Shared across card teaser, article deck under H1, meta description, JSON-LD, and llms.txt. */
    description: z.string().min(15).max(160),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    /** Subject category on the folder tab and /reports/ filter strip. */
    category: z.enum(REPORT_CATEGORIES),
    /** Editorial format badge and card CTA label. */
    format: z.enum(REPORT_FORMATS).optional().default('guide'),
    /** Dedicated SIF articles only: gates the mandatory SEBI SIF warning (L1 principles). */
    isSif: z.boolean().optional().default(false),
    /** Lower numbers appear first on the homepage and pinned at the top of /reports/. */
    featured: z.number().int().positive().optional(),
    /** Up to 2 report slugs rendered in the bottom "Read next" band. */
    related: z.array(z.string()).max(2).optional(),
    /** Underlying AMFI/NAV data cut-off date, shown in metadata when data-backed. */
    dataAsOf: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    /** Optional override; computed automatically from word count when omitted. */
    readTime: z.string().optional(),
    /** Service invite rendered above notes; omit for subscribe-only articles. */
    serviceInvite: z.object({
      heading: z.string().max(80),
      line: z.string().max(220),
      /** Optional prefilled WhatsApp message tailored to the article topic. */
      whatsappText: z.string().max(220).optional(),
      /** Optional link to the matching service page (e.g. /invest/portfolio-review/). */
      serviceLink: z.object({
        label: z.string().max(60),
        href: z.string().startsWith('/'),
      }).optional(),
      /** utm_campaign on the booking link, e.g. 'c01'. Defaults to the report slug. */
      campaign: z.string().regex(/^[a-z0-9_-]+$/).optional(),
    }).optional(),
    /** Questions answered in the body ("## Questions"), emitted as FAQPage JSON-LD. */
    faq: z.array(z.object({
      question: z.string().min(5),
      answer: z.string().min(5),
    })).optional(),
    /** Optional per-report SEO overrides validated by astro-seo-graph. */
    seo: seoSchema(image).optional(),
  }),
});

export const collections = { reports };
