function mergeRanges(ranges) {
  if (!ranges || ranges.length === 0) return [];
  const sorted = [...ranges].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged = [sorted[0]];

  for (let i = 1; i < sorted.length; i += 1) {
    const [start, end] = sorted[i];
    const last = merged[merged.length - 1];
    if (start <= last[1] + 1) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }
  return merged;
}

function findTokenRanges(text, query) {
  if (!text || !query) return [];
  const lowerText = text.toLowerCase();
  const tokens = query
    .toLowerCase()
    .replace(/[().,/\\_-]+/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length >= 2);

  const ranges = [];
  for (const token of tokens) {
    let idx = lowerText.indexOf(token);
    while (idx !== -1) {
      ranges.push([idx, idx + token.length - 1]);
      idx = lowerText.indexOf(token, idx + token.length);
    }
  }
  return mergeRanges(ranges);
}

/**
 * Renders text with subtle sage highlighting for Fuse.js or normalized token matches.
 */
export function HighlightMatch({ text, matches, fieldKey, query }) {
  if (!text) return null;

  const fieldMatch = matches?.find((match) => match.key === fieldKey);
  const directRanges = mergeRanges(fieldMatch?.indices);
  const tokenRanges =
    directRanges.length > 0 ? directRanges : findTokenRanges(text, query);

  if (tokenRanges.length === 0) {
    return <>{text}</>;
  }

  const segments = [];
  let cursor = 0;

  for (const [start, end] of tokenRanges) {
    if (start > cursor) {
      segments.push({ text: text.slice(cursor, start), highlighted: false });
    }
    if (end >= start) {
      segments.push({ text: text.slice(start, end + 1), highlighted: true });
      cursor = end + 1;
    }
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), highlighted: false });
  }

  return (
    <>
      {segments.map((segment, idx) =>
        segment.highlighted ? (
          <mark
            key={`${idx}-${segment.text}`}
            className="rounded-xs bg-[#DCE9E0] px-0.5 text-[#173F35]"
          >
            {segment.text}
          </mark>
        ) : (
          <span key={`${idx}-${segment.text}`}>{segment.text}</span>
        )
      )}
    </>
  );
}
