import { getCollection } from 'astro:content';
import { createMarkdownEndpoint } from '@jdevalk/astro-seo-graph';
import { SITE_URL } from '../../lib/site-urls';
import { REGISTERED_NAME } from '../../lib/distributor';
import { stripSubscribeMarker } from '../../lib/remark-investigation-brief-cta.mjs';

const NOTES_MARKER_LINE = /^<!--\s*notes\s*-->\s*$/gim;

const getReports = async () =>
  (await getCollection('reports')).filter((report) => !report.id.startsWith('_'));

const preserveLocalImageContext = (body: string): string =>
  stripSubscribeMarker(body)
    .replace(NOTES_MARKER_LINE, '')
    .replace(
      /!\[([^\]]*)\]\(\.\.\/\.\.\/assets\/images\/[^)]+\)/g,
      (_image, alt: string) => alt ? `*Figure: ${alt}*` : '',
    );

export const getStaticPaths = async () =>
  (await getReports()).map((report) => ({
    params: { slug: report.slug },
  }));

export const GET = createMarkdownEndpoint({
  entries: getReports,
  mapper: (report, slug) => report.slug !== slug ? null : ({
    frontmatter: {
      title: report.data.title,
      canonical: new URL(`/reports/${report.slug}/`, SITE_URL),
      pubDate: report.data.date,
      updatedDate: report.data.updated,
      author: REGISTERED_NAME,
      description: report.data.seo?.description ?? report.data.description,
      categories: [report.data.category],
    },
    body: report.body,
    transformBody: preserveLocalImageContext,
  }),
  cacheControl: 'public, max-age=3600',
});
