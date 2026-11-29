import { getCollection } from 'astro:content';
import { OG_PAGE_FOOTER, renderOgCard } from '../../../lib/og-card';
import { reportCategoryLabel, reportFormatLabel } from '../../../lib/report-categories';

export async function getStaticPaths() {
  const reports = await getCollection('reports');

  return reports
    .filter((report) => !report.id.startsWith('_'))
    .map((report) => ({
      params: { slug: report.slug },
      props: { report },
    }));
}

export async function GET({ props }) {
  const { title, category, format = 'guide' } = props.report.data;
  const categoryLabel = reportCategoryLabel(category);
  const eyebrow = format === 'case-study'
    ? `${categoryLabel} · ${reportFormatLabel(format)}`
    : categoryLabel;

  return renderOgCard({
    eyebrow,
    title,
    titleFont: 'serif',
    ...OG_PAGE_FOOTER,
  });
}
