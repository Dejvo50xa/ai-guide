// Apply Czech line-breaking only to the rendered copy. The input values, search,
// saved prompts, clipboard text and files are deliberately left as supplied.
const cs = document.documentElement.lang === 'cs';
export function typeset(value) {
  if (!cs || typeof value !== 'string') return value;
  return value
    .replace(/(^|[\s(„])([ksvzouiKaSVZOUIA]) (?=\S)/gu, '$1$2\u00a0')
    .replace(
      /(\d) (?=(?:%|Kč|€|USD|EUR|min(?:ut\w*)?|[hsm]|hodin(?:y|u)?|krok(?:ů|y)?|let|MB|GB|tokenů|slov|dní|bodů|sekund)(?=[\s.,:;)]|$))/gu,
      '$1\u00a0',
    );
}
