---
# ARTICLE TEMPLATE - Copy this file to create new reports, guides, or case studies.
# This file documents every frontmatter field enforced by `src/content.config.ts`.
#
# Filename = URL. Use kebab-case, keep it short and searchable.
#   five-checks-mutual-fund.md  ->  /reports/five-checks-mutual-fund/
# Get the filename right BEFORE publishing. Renaming a live article breaks its URL.

# TITLE -> the <h1> and the default browser, search, social-card, and JSON-LD title.
#          Use `seo.title` below if search copy should be shorter or different.
title: "Your Article Title Here"

# DESCRIPTION -> Shared across the report card teaser, the article deck under <h1>,
#          meta description, Open Graph, JSON-LD, and llms.txt (~155 chars).
description: "Plain-English summary of what this guide or case study covers for Indian investors (~155 chars)."

# DATES
# Published date (`YYYY-MM-DD`). Used for sorting (when not `featured`) and JSON-LD datePublished.
date: "2026-11-29"

# Optional (`YYYY-MM-DD`). Set when materially editing a published article (JSON-LD dateModified).
# updated: "2026-12-10"

# Optional (`YYYY-MM-DD`). Underlying AMFI/NAV data cut-off date, shown in article metadata.
# dataAsOf: "2026-11-25"

# TAXONOMY & DISPLAY
# Subject category on the folder tab and `/reports/` filter strip (`src/lib/report-categories.ts`).
# Must be one of: "Portfolio" | "Mutual Funds" | "SIFs" | "GIFT City" | "Investing"
category: "Mutual Funds"

# Editorial format badge and card CTA label.
# Must be one of: "case-study" | "guide" | "analysis" (defaults to "guide").
format: "guide"

# Dedicated SIF articles only: set `true` to render the mandatory SEBI SIF warning (L1 principles).
# Never set `true` on non-SIF articles.
# isSif: false

# Optional positive integer. Lower numbers appear first on `/` and pinned at the top of `/reports/`.
# featured: 1

# Optional list of up to 2 report slugs rendered in the bottom "Read next" band.
# related:
#   - "same-category-different-returns"
#   - "five-checks-mutual-fund"

# Optional override (computed automatically from word count when omitted).
# readTime: "6 min read"

# SERVICE INVITE (omit for subscribe-only articles)
# Rendered above `<!-- notes -->` (after `ArticleAuthorStrip`), with WhatsApp as primary CTA.
# serviceInvite:
#   heading: "Want us to look at your own funds?"
#   line: "On your request, we review every fund you hold: costs, overlap, and fit with your goals, before you decide what to change."
#   whatsappText: "Hi Ishpreet, I read your guide and want to check my mutual funds."
#   serviceLink:
#     label: "How a portfolio review works"
#     href: "/invest/portfolio-review/"
#   campaign: "my-slug"

# OPTIONAL FAQPage JSON-LD
# Must match the visible Q&As in `## Questions people ask` below.
# faq:
#   - question: "What is the main question readers ask?"
#     answer: "Give the same clear, factual answer shown in the visible FAQ section."

# OPTIONAL SEO OVERRIDES (validated by `@jdevalk/astro-seo-graph`)
# Omit unless search title/description should differ from `title`/`description`, or using a custom share image.
# seo:
#   title: "Concise Search Title (<= 65 chars with site suffix)"
#   description: "Search-focused description that differs from the visible deck."
#   image:
#     src: "../../assets/images/reports/your-article-slug/social-card.jpg"
#     alt: "Describe the custom social card"
---

<!--
CONTENT & COMPLIANCE GUIDELINES
===============================
- Writing rules: `../fund_distribution_business/content/writing_rules.md`
- L1 compliance: `../fund_distribution_business/compliance/l1_principles.md`
- Teach with categories and unnamed funds only — never name schemes or AMCs in public.
- Never put performance figures on report cards or promise/predict returns.

STRUCTURE RULES
- NEVER add an H1 (`#`) — `ArticleLayout.astro` renders `title` as the page's only H1.
- Do NOT add a manual author strip, subscribe band, or disclaimer — `ArticleLayout.astro`
  renders `ArticleAuthorStrip`, `ArticleServiceInvite` (or subscribe card), and `RiskDisclosures`.
- Put `<!-- subscribe -->` on its own line right after the main finding to insert the
  mid-article subscribe box (`src/lib/remark-investigation-brief-cta.mjs`). Max one per article.
- Put `<!-- notes -->` on its own line before `## Questions people ask` / `## Notes, sources and disclaimers`
  so `ArticleAuthorStrip` and `ArticleServiceInvite` render above the notes, FAQ, and sources.

DATA & EVIDENCE RULE
- Keep raw evidence CSVs internal (`fund_distribution_business`). Do NOT publish raw CSV
  downloads on articles or add `Dataset` schema.
- Present key figures in an inline Markdown table or chart with data source and as-of date.
- On data-heavy pieces, you may offer the full category-level data on email request in Sources:
  `Want the full category-level data behind these charts? Email [contact@fundinvestigator.com](mailto:contact@fundinvestigator.com).`

WRITING FOR AI ANSWER ENGINES
- Make each heading and section self-contained ("one heading + text under it" is what engines quote).
- Phrase headings as the questions a reader would actually ask.
- Cite primary sources (AMFI, SEBI, NSE/Nifty TRI) and the as-of date.

IMAGE WORKFLOW
==============
1. Store images in `src/assets/images/reports/{your-article-slug}/` (e.g. `chart.png`).
2. Reference them with relative paths in Markdown:
   `![Descriptive alt text](../../assets/images/reports/your-article-slug/chart.png)`
3. Astro automatically converts and optimizes them to WebP/AVIF with responsive `srcset`.
-->

Start with a direct, plain-English answer to the core question so both readers and search engines see the key takeaway right away.

## Why does this matter for your portfolio?

Explain the category-level concept or investor decision with concrete numbers or an anonymized illustration.

<!-- subscribe -->

## How do the numbers compare?

| Category | Metric A | Metric B | Benchmark |
|---|---|---|---|
| Large cap | ... | ... | ... |

<!-- notes -->

## Questions people ask

**What is the main question readers ask?**
Give the same clear, factual answer listed in `faq` frontmatter.

## Notes, sources and disclaimers

**Sources.** Fund Investigator analysis of AMFI data and total return indices. Data as of DD Month YYYY.

Want the full category-level data behind these charts? Email [contact@fundinvestigator.com](mailto:contact@fundinvestigator.com).

**Limits.** These are past results for categories, not any named fund or recommendation. Past performance does not guarantee future returns.

---

<!-- MARKDOWN REFERENCE -->

<!-- Headings -->
## Second Level Heading
### Third Level Heading

<!-- Emphasis & Lists -->
*italic* · **bold** · `- bullet` · `1. numbered`

<!-- Links & Footnotes -->
[Link text](https://example.com)
Data is published by AMFI.[^source]

[^source]: [AMFI](https://www.amfiindia.com/)

<!-- Optimized local image -->
<!-- ![Descriptive alt text](../../assets/images/reports/your-article-slug/chart-name.png) -->
