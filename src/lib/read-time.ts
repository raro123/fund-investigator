/** Compute reading time from markdown body unless an explicit override is given. */
export function computeReadTime(markdownBody: string, override?: string): string {
  if (override?.trim()) return override.trim();

  const plainText = markdownBody
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = plainText ? plainText.split(' ').length : 0;
  const minutes = Math.max(2, Math.round(words / 200));
  return `${minutes} min read`;
}
