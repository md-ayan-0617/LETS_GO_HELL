import { Fragment } from 'react';

/**
 * Renders currency strings so the ₹ (U+20B9) glyph always uses Noto Sans / Plus Jakarta Sans
 * rather than falling back to Space Mono's missing-glyph box.
 */
export function formatRupeeNodes(text) {
  const str = String(text ?? '');
  if (!str.includes('₹')) return str;
  const parts = str.split('₹');
  return parts.map((part, idx) => (
    <Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && <span className="font-rupee">₹</span>}
    </Fragment>
  ));
}

export default function Rupee({ value, className = '' }) {
  return <span className={className}>{formatRupeeNodes(value)}</span>;
}
