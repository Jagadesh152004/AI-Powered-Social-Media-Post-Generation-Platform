const OUTER_QUOTE_PAIRS = [
  ['"', '"'],
  ['“', '”'],
  ["'", "'"],
  ['‘', '’'],
];

function stripOuterQuotes(text) {
  let result = text.trim();
  let changed = true;

  while (changed && result.length >= 2) {
    changed = false;
    for (const [open, close] of OUTER_QUOTE_PAIRS) {
      if (result.startsWith(open) && result.endsWith(close)) {
        result = result.slice(open.length, result.length - close.length).trim();
        changed = true;
        break;
      }
    }
  }

  return result;
}

function stripLeadingLabels(text) {
  return text
    .replace(/^\s*(?:post\s+)?(?:caption|description)\s*:\s*/i, '')
    .trim();
}

function normalizeHashtagToken(token) {
  const cleaned = token
    .trim()
    .replace(/^[,;.|]+|[,;.|]+$/g, '');
  if (!cleaned || cleaned === '#') return '';
  const tag = cleaned.startsWith('#') ? cleaned : `#${cleaned}`;
  return /^#[A-Za-z0-9_]+$/.test(tag) ? tag : '';
}

/**
 * Cleans postDescription (strips CAPTION: labels, outer quotes, and trailing hashtag blocks),
 * extracts embedded hashtags when needed, and deduplicates all hashtags case-insensitively.
 */
export function formatPostDescriptionAndHashtags(
  rawDescription = '',
  rawHashtags = ''
) {
  let caption = typeof rawDescription === 'string' ? rawDescription.trim() : '';

  // Strip outer quotes & CAPTION: labels in either order
  caption = stripOuterQuotes(caption);
  caption = stripLeadingLabels(caption);
  caption = stripOuterQuotes(caption);

  // Collect hashtags from both embedded description text and the dedicated hashtags field
  const collectedTokens = [];

  const embeddedMatches = caption.match(/#[A-Za-z0-9_]+/g) || [];
  collectedTokens.push(...embeddedMatches);

  if (Array.isArray(rawHashtags)) {
    collectedTokens.push(...rawHashtags.map(String));
  } else if (typeof rawHashtags === 'string' && rawHashtags.trim()) {
    const cleanedRaw = rawHashtags.replace(/^\s*hashtags?\s*:\s*/i, '');
    collectedTokens.push(...cleanedRaw.split(/[\s,]+/));
  }

  const seenLower = new Set();
  const hashtagsList = [];
  for (const token of collectedTokens) {
    const normalized = normalizeHashtagToken(token);
    if (!normalized) continue;
    const key = normalized.toLowerCase();
    if (!seenLower.has(key)) {
      seenLower.add(key);
      hashtagsList.push(normalized);
    }
  }

  // Remove trailing "Hashtags: ..." lines or trailing blocks of hashtags from caption
  caption = caption
    .replace(
      /(?:\r?\n|\s)*(?:hashtags?\s*:\s*)?(?:#[A-Za-z0-9_]+[\s,]*)+$/i,
      ''
    )
    .replace(/\r?\n\s*hashtags?\s*:\s*$/i, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Final pass on outer quotes/labels in case quotes wrapped caption + hashtags together
  caption = stripOuterQuotes(stripLeadingLabels(stripOuterQuotes(caption)));

  const hashtagsText = hashtagsList.join(' ');
  const combinedCopyText = [caption, hashtagsText].filter(Boolean).join('\n\n');

  return {
    cleanCaption: caption,
    hashtagsList,
    hashtagsText,
    combinedCopyText,
  };
}
