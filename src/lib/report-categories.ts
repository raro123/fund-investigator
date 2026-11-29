/** Display labels and metadata helpers for report categories and formats. */
export const REPORT_CATEGORIES = [
  'Portfolio',
  'Mutual Funds',
  'SIFs',
  'GIFT City',
  'Investing',
] as const;

export type ReportCategory = (typeof REPORT_CATEGORIES)[number];

/** Display labels for report categories, in filter pill order. */
export const categoryLabels = {
  'Portfolio': 'Portfolio',
  'Mutual Funds': 'Mutual Funds',
  'SIFs': 'SIFs',
  'GIFT City': 'GIFT City',
  'Investing': 'Investing',
} as const satisfies Record<ReportCategory, string>;

export function reportCategoryLabel(category: ReportCategory): string {
  return categoryLabels[category];
}

export const REPORT_FORMATS = ['case-study', 'guide', 'analysis'] as const;

export type ReportFormat = (typeof REPORT_FORMATS)[number];

const formatLabels: Record<ReportFormat, string> = {
  'case-study': 'Case Study',
  'guide': 'Guide',
  'analysis': 'Analysis',
};

const formatCtas: Record<ReportFormat, string> = {
  'case-study': 'Read case study →',
  'guide': 'Read guide →',
  'analysis': 'Read analysis →',
};

export function reportFormatLabel(format: ReportFormat = 'guide'): string {
  return formatLabels[format];
}

export function reportFormatCta(format: ReportFormat = 'guide'): string {
  return formatCtas[format];
}
