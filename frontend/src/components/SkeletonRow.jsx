import React from 'react';

export default function SkeletonRow({ cols = 4 }) {
  return (
    <tr style={s.row}>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} style={s.cell}>
          <div style={{ ...s.shimmer, width: i === 0 ? '60%' : i === cols - 1 ? '40%' : '75%' }} />
        </td>
      ))}
    </tr>
  );
}

const shimmerAnim = `
  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
`;

// Inject once
if (typeof document !== 'undefined' && !document.getElementById('shimmer-style')) {
  const el = document.createElement('style');
  el.id = 'shimmer-style';
  el.textContent = shimmerAnim;
  document.head.appendChild(el);
}

const s = {
  row: { borderBottom: '1px solid var(--border-subtle)' },
  cell: { padding: '14px 16px' },
  shimmer: {
    height: 12,
    borderRadius: 6,
    background: 'linear-gradient(90deg, var(--bg-elevated) 25%, var(--bg-hover) 50%, var(--bg-elevated) 75%)',
    backgroundSize: '800px 100%',
    animation: 'shimmer 1.4s infinite linear',
  },
};
